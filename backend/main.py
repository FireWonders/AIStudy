import os
import json
import base64
import io
from typing import List
from pathlib import Path
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI

# Base Settings
# Load .env file from the same directory as the script
dotenv_path = Path(__file__).parent / '.env'
load_dotenv(dotenv_path=dotenv_path)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
# 디버깅 코드 추가
if GEMINI_API_KEY is None:
    print("🚨 오류: GEMINI_API_KEY가 로드되지 않았습니다. .env 파일과 변수명을 확인하세요.")


# 시스템 프롬프트 로드
try:
    with open("backend/System-Prompt.md", "r", encoding="utf-8") as f:
        system_prompt = f.read()
except FileNotFoundError:
    system_prompt = "You are a helpful assistant." # Fallback

# Gemini 클라이언트 초기화
client = OpenAI(
    api_key=GEMINI_API_KEY,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)

# --- FastAPI 앱 설정 ---
app = FastAPI()

# CORS 미들웨어 추가 (React 앱과의 통신을 위해)
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 데이터 모델 정의 (Pydantic) ---
class Message(BaseModel):
    text: str
    sender: str

class ChatRequest(BaseModel):
    history: List[Message]

class ChatResponse(BaseModel):
    answer: str | None = None
    toolUse: str | None = None
    plotlyGraph: dict | None = None
    tableData: dict | None = None

# --- 도구(Tool) 정의 ---
tools = [
    {
        "type": "function",
        "function": {
            "name": "table",
            "description": "Displays data in a tabular format.",
            "parameters": {
                "type": "object",
                "properties": {
                    "headers": {
                        "type": "string",
                        "description": "A JSON string representing a list of header titles. Example: '[\"Column 1\", \"Column 2\"]'",
                    },
                    "rows": {
                        "type": "string",
                        "description": "A JSON string representing a list of lists, where each inner list is a row of data. Example: '[[\"Data A1\", \"Data B1\"], [\"Data A2\", \"Data B2\"]]'",
                    }
                },
                "required": ["headers", "rows"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "create_graph",
            "description": "Generates the necessary JSON objects for an interactive Plotly chart.",
            "parameters": {
                "type": "object",
                "properties": {
                    "data": {
                        "type": "string",
                        "description": "A JSON string representing the 'data' array for a Plotly chart. The model must generate the data points for x and y axes itself. Example: '[{\"x\": [0, 1, 2], \"y\": [0, 1, 4], \"type\": \"scatter\"}]'"
                    },
                    "layout": {
                        "type": "string",
                        "description": "A JSON string representing the 'layout' object for a Plotly chart. Example: '{\"title\": \"My Graph\"}'"
                    }
                },
                "required": ["data", "layout"],
            },
        },
    },
    {
        "type": "function",
        "function": {
            "name": "calculator",
            "description": "산술 연산을 수행하는 간단한 계산기",
            "parameters": {
                "type": "object",
                "properties": {
                    "expression": {
                        "type": "string",
                        "description": "평가할 수학 표현식 (예: '2 + 2')",
                    }
                },
                "required": ["expression"],
            },
        },
    }
]

# --- AI 응답 생성 함수 ---
def get_ai_response(messages: List[dict]):
    """Gemini API를 호출하여 AI 응답 또는 도구 사용 요청을 받습니다."""
    try:
        response = client.chat.completions.create(
            model="gemini-2.5-flash",
            messages=messages,
            tools=tools,
            tool_choice="auto",
        )
        return response.choices[0].message
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        return None

# --- API 엔드포인트 ---
@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """프론트엔드로부터 대화 기록을 받아 AI 응답 또는 도구 사용 정보를 반환합니다."""
    
    # API 호출을 위한 메시지 기록 빌드
    messages = [{"role": "system", "content": system_prompt}]
    for msg in request.history:
        role = "user" if msg.sender == "user" else "assistant"
        messages.append({"role": role, "content": msg.text})

    # 모델로부터 응답 받기
    ai_message = get_ai_response(messages)

    if not ai_message:
        return ChatResponse(answer="AI 응답을 생성하는 데 실패했습니다.")

    # 도구 사용 요청이 있는지 확인
    if ai_message.tool_calls:
        tool_calls = ai_message.tool_calls
        tc = tool_calls[0] # 간단하게 첫 번째 도구 호출만 처리
        function_name = tc.function.name
        function_args = json.loads(tc.function.arguments)

        tool_use_str = f"Tool: {function_name}\nArguments: {json.dumps(function_args, indent=2)}\n"

        if function_name == "table":
            try:
                headers = json.loads(function_args["headers"])
                rows = json.loads(function_args["rows"])
                
                table_json = {
                    "headers": headers,
                    "rows": rows
                }
                
                return ChatResponse(
                    answer="데이터를 표 형식으로 표시합니다.",
                    toolUse=tool_use_str,
                    tableData=table_json
                )
            except Exception as e:
                return ChatResponse(answer=f"테이블 데이터 처리 중 오류 발생: {e}", toolUse=tool_use_str)

        elif function_name == "create_graph":
            try:
                # LLM returns 'data' and 'layout' as JSON strings.
                # We parse them and combine them into a single dict for the frontend.
                graph_data = json.loads(function_args["data"])
                graph_layout = json.loads(function_args["layout"])
                
                plotly_json = {
                    "data": graph_data,
                    "layout": graph_layout
                }
                
                return ChatResponse(
                    answer="인터랙티브 그래프를 생성했습니다.",
                    toolUse=tool_use_str,
                    plotlyGraph=plotly_json
                )
            except Exception as e:
                return ChatResponse(answer=f"그래프 데이터 처리 중 오류 발생: {e}", toolUse=tool_use_str)

        elif function_name == "calculator":
            try:
                expression = function_args['expression']
                # WARNING: eval() can be a security risk.
                # Here it's used for simple math, but should be handled with care.
                result = eval(expression)
                answer_text = f"계산 결과: {expression} = {result}"
                return ChatResponse(answer=answer_text, toolUse=tool_use_str)
            except Exception as e:
                return ChatResponse(answer=f"계산 중 오류 발생: {e}", toolUse=tool_use_str)
        
        else:
            # 알 수 없는 도구에 대한 처리
            answer_text = f"알 수 없는 도구를 사용하려고 합니다: {function_name}"
            return ChatResponse(answer=answer_text, toolUse=tool_use_str)

    # 도구 사용이 없으면 일반 텍스트 응답 처리
    raw_response = ai_message.content
    try:
        # 시스템 프롬프트가 JSON 출력을 요구하는 경우 파싱
        if raw_response.strip().startswith("```json"):
            cleaned_response = raw_response.strip()[7:-3].strip()
        else:
            cleaned_response = raw_response
        response_json = json.loads(cleaned_response)
        ai_answer = response_json.get("AI-Answer", raw_response)
        return ChatResponse(answer=ai_answer)
    except (json.JSONDecodeError, AttributeError):
        return ChatResponse(answer=raw_response)