# EMS(Easy-Makes-Solution) Helper (AI Chatbot)

본 프로젝트는 Gemini API를 활용하여 사용자 질문에 답변하고, 다양한 도구(계산, 그래프 및 표 생성)를 사용하여 상호작용하는 AI 챗봇 애플리케이션입니다.

## 주요 기능

- **실시간 채팅**: 사용자와 AI 간의 실시간 대화 인터페이스
- **다중 대화 관리**: 여러 개의 대화 채널을 생성하고 관리
- **Tool-Use 아키텍처**: AI가 필요에 따라 내장된 도구를 사용하여 답변 생성
  - **계산기**: 간단한 사칙연산 수행
  - **인터랙티브 그래프 생성**: Plotly를 사용하여 동적인 그래프 생성 및 표시
  - **테이블 생성**: 데이터를 표 형식으로 시각화
- **대화 기록 다운로드**: 현재까지의 대화 내용을 JSON 파일로 다운로드

## 기술 스택

- **Backend**: Python, FastAPI, Uvicorn
- **Frontend**: React, react-plotly.js
- **LLM**: Google Gemini

## 프로젝트 구조

```
/
├── backend/              # 백엔드 소스 코드
│   ├── main.py           # FastAPI 서버 로직
│   ├── System-Prompt.md  # AI 시스템 프롬프트
│   └── backend.md        # 백엔드 상세 문서
│
├── WebClient/my-app/     # 프론트엔드(React) 소스 코드
│   ├── src/
│   │   ├── App.js        # 메인 애플리케이션 컴포넌트
│   │   ├── ChatWindow.js # 채팅창 UI
│   │   └── BotMessage.js # 봇 메시지 렌더링
│   │
│   └── webclient.md      # 프론트엔드 상세 문서
│
└── README.md             # 프로젝트 개요 및 안내
```

## 설치 및 실행

### 사전 요구사항

- [Python](https://www.python.org/) (3.9 이상 권장)
- [Node.js](https://nodejs.org/en) 및 [npm](https://www.npmjs.com/)
- `uv` (Python 패키지 매니저): `pip install uv`

### 1. 백엔드 설정 및 실행

1.  **API 키 설정**:
    - `backend` 폴더에 `.env` 파일을 생성합니다.
    - 파일 내용에 `GEMINI_API_KEY=your_gemini_api_key` 형식으로 자신의 Gemini API 키를 입력합니다.

2.  **의존성 설치**:
    - 프로젝트 루트 디렉토리에서 다음 명령어를 실행합니다.
      ```shell
      python -m uv pip install -r requirements.txt
      ```
    > **참고**: `requirements.txt` 파일이 없는 경우, `uv pip freeze > requirements.txt` 명령어로 생성할 수 있습니다. 현재 필요한 주요 라이브러리는 `fastapi`, `uvicorn`, `python-dotenv`, `openai` (Gemini 호환용), `plotly`, `numpy` 입니다.

3.  **서버 실행**:
    - 프로젝트 루트 디렉토리에서 다음 명령어를 실행합니다.
      ```shell
      python -m uvicorn backend.main:app --reload
      ```
    - 서버는 `http://127.0.0.1:8000` 에서 실행됩니다.

### 2. 프론트엔드 설정 및 실행

1.  **의존성 설치**:
    - `WebClient/my-app` 디렉토리로 이동하여 다음 명령어를 실행합니다.
      ```shell
      cd WebClient/my-app
      npm install
      ```

2.  **개발 서버 실행**:
    - `WebClient/my-app` 디렉토리에서 다음 명령어를 실행합니다.
      ```shell
      npm start
      ```
    - React 앱이 `http://localhost:3000` 에서 열립니다.

이제 브라우저에서 `http://localhost:3000` 주소로 접속하여 챗봇을 사용할 수 있습니다.
