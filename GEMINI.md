# 프로젝트 목적

LLM 서비스를 활용한 AI 응답 생성 챗봇

# 프로젝트 참고사항

1. 본 프로젝트에서 미리 작성된 내용은 다른 개발자와 협업할 수 있도록 작성된 산출물의 용어를 개발자 관점에서 뉘앙스를 수정하는 정도의 변경은 허용한다.
2. 기능 추가가 되었을 경우, 각 markdown 문서에 추가된 기능과, 추가된 기능이 모듈화되어 어떻게 사용 가능한지 comment 남긴다.

# 구현하고자 하는 기능

## backend

### 백엔드 기능은 LLM을 통한 User 답변 생성 기능이다.

1. backend 폴더를 통해 모듈화 하여 관리.
2. backend 관련 기능을 구현한 것은 backend.md를 통하여 어떤 기능이 구현되었는지 관리한다.
3. LLM 답변에 대한 기본 System Prompt는 System-Prompt.md 를 통하여 작성하고 사용한다.

<!--
**구현 완료 코멘트:**
- `backend/main.py`에 FastAPI를 사용하여 백엔드 서버를 구현했습니다.
- LLM(Gemini)을 연동하고, 사용자의 요청에 따라 답변을 생성하는 `/chat` API 엔드포인트를 구현했습니다.
- 계산기, Plotly 그래프, 테이블 생성 등 AI가 사용할 수 있는 '도구(Tool)' 아키텍처를 구축했습니다.
- 상세 내용은 신규 생성된 `backend/backend.md` 파일에 모두 기록했습니다.
-->

## WebClient

### WebClient 기능은 User의 Prompt를 받아 백엔드에 전달, LLM을 통하여 백엔드에서 처리한 User의 답변을 다시 프론트엔드로 display 하는 역할이다.

1. WebClient 폴더를 통해 모듈화 하여 관리.
2. WebClinet 관련 기능을 구현한 것은 Webclient.md를 통하여 어떤 기능이 구현되었는지 관리한다.
3. 기본적으로 WebClient는 React를 통하여 구현되어야 하며, 필수 기능으로는 Chat History 표시 기능이 있다.

<!--
**구현 완료 코멘트:**
- `WebClient/my-app`에 React 기반의 웹 클라이언트를 구현했습니다.
- 사용자의 입력을 받아 백엔드 API로 전송하고, 받은 응답을 화면에 표시하는 실시간 채팅 기능을 구현했습니다.
- 채팅 히스토리 표시 기능이 구현되었으며, 백엔드에서 받은 텍스트, Plotly 그래프, 테이블 등 다양한 형태의 콘텐츠를 렌더링합니다.
- 상세 내용은 `WebClient/my-app/webclient.md` 파일에 모두 기록했습니다.
-->

# 당부사항

## Python 관련

1. python -m command 방식을 활용하여 실행할 것.
2. pip 대신 python -m uv add library_name 방식을 활용할 것.