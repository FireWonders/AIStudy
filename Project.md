# LLM 백엔드 개발 요약

본 문서는 프로젝트의 초기 계획이었던 `LangGraph` 기반 설계를, 실제 구현된 **FastAPI 기반의 Tool-Use 아키텍처**에 맞게 요약하고 정리한 문서입니다.

### **1단계: 프로젝트 설정 및 환경 구축**

- **결과:** FastAPI를 기반으로 백엔드 프로젝트 구조를 설정하고, `uv`를 통해 필요한 라이브러리를 설치했습니다.
- **세부 내용:**
    1.  `backend` 디렉토리 내에 FastAPI 애플리케이션(`main.py`)을 구성했습니다.
    2.  주요 라이브러리를 설치했습니다.
        - `fastapi`: API 서버 프레임워크
        - `uvicorn`: ASGI 서버
        - `openai`: Google Gemini API 연동 (OpenAI 호환 라이브러리 사용)
        - `python-dotenv`: API 키 등 환경 변수 관리
        - `plotly`, `numpy`: 그래프 생성 및 데이터 처리

### **2단계: Tool-Use 아키텍처 설계**

- **결과:** AI가 특정 작업을 수행할 수 있도록 여러 '도구(Tool)'를 정의하고, AI가 이 도구들을 선택적으로 호출할 수 있는 아키텍처를 구현했습니다.
- **세부 내용:**
    1.  **도구 정의**: `main.py` 내의 `tools` 리스트에 AI가 사용할 수 있는 도구들의 명세를 JSON 형식으로 정의했습니다.
        - **`calculator`**: 간단한 수학 표현식을 계산합니다.
        - **`create_graph`**: Plotly 라이브러리용 `data`와 `layout` JSON을 생성하여 인터랙티브 그래프를 그립니다.
        - **`table`**: `headers`와 `rows` 데이터를 받아 표를 생성합니다.
    2.  **도구 호출 로직**: `chat` 엔드포인트 내에서 AI의 응답에 `tool_calls`가 포함되어 있는지 확인하고, 포함되어 있다면 해당 도구의 이름에 맞는 로직(계산, 그래프 데이터 파싱 등)을 실행하여 결과를 처리합니다.

### **3단계: FastAPI 서버 및 API 엔드포인트 구현**

- **결과:** 프론트엔드(React)와 통신하기 위한 `/chat` POST 엔드포인트를 구현했습니다.
- **세부 내용:**
    1.  `main.py`에 FastAPI 앱을 초기화하고, React 앱(`http://localhost:3000`)의 요청을 허용하도록 CORS 미들웨어를 설정했습니다.
    2.  Pydantic 모델(`ChatRequest`, `ChatResponse`)을 사용하여 요청과 응답의 데이터 형식을 명확하게 정의했습니다. `ChatResponse`는 텍스트(`answer`) 외에도 `toolUse`, `plotlyGraph`, `tableData` 등 다양한 결과물을 담을 수 있도록 설계되었습니다.
    3.  `/chat` 엔드포인트는 프론트엔드로부터 대화 기록을 받아 AI와 통신한 후, 그 결과를 `ChatResponse` 모델에 맞춰 반환합니다.

### **4단계: 환경설정 및 실행**

- **결과:** `.env` 파일을 통해 API 키를 안전하게 관리하고, `uvicorn`으로 서버를 실행하여 정상 작동을 확인했습니다.
- **세부 내용:**
    1.  `backend/.env` 파일에 `GEMINI_API_KEY`를 저장하여 코드와 민감 정보를 분리했습니다.
    2.  프로젝트 루트에서 `python -m uvicorn backend.main:app --reload` 명령어를 통해 개발 서버를 실행합니다.