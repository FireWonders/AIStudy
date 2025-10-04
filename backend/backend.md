# Backend Technical Specification

## 1. Architecture Overview

The backend is built with Python using the **FastAPI** framework. It serves as an API server that receives chat messages from the frontend, communicates with the Google Gemini LLM to get an appropriate response, and handles various "tool-use" scenarios.

Key characteristics:
- **ASGI Server**: Uses `uvicorn` for high-performance asynchronous request handling.
- **Dependency Management**: Uses `uv` for fast and efficient package management.
- **API Validation**: Leverages Pydantic models for automatic request/response validation and documentation.

## 2. File Structure

- `main.py`: The core of the backend. Contains the FastAPI app, all API endpoint logic, tool definitions, and communication with the Gemini API.
- `System-Prompt.md`: A markdown file containing the base instructions (system prompt) for the AI model. This allows for easy modification of the AI's core behavior without changing the code.
- `.env`: Stores the `GEMINI_API_KEY`. This file is not committed to version control for security.
- `requirements.txt`: A list of all Python dependencies for the project.

## 3. API Endpoint: `/chat`

- **Method**: `POST`
- **Description**: The single endpoint for all chat interactions.

### Request Body

The endpoint expects a JSON object conforming to the `ChatRequest` model:

```json
{
  "history": [
    {
      "text": "User's first message",
      "sender": "user"
    },
    {
      "text": "Bot's first response",
      "sender": "bot"
    }
  ]
}
```

### Response Body

The endpoint returns a JSON object conforming to the `ChatResponse` model. All fields are optional and only included when necessary.

```json
{
  "answer": "The AI's text response.",
  "toolUse": "A string detailing the tool call, including arguments.",
  "plotlyGraph": { 
    "data": [ ... ], 
    "layout": { ... } 
  },
  "tableData": {
    "headers": [ ... ],
    "rows": [ [ ... ], [ ... ] ]
  }
}
```

## 4. Tool-Use Implementation

The backend is designed with a tool-use architecture. The AI is presented with a list of available tools and can decide to call one if a user's request requires it. The logic for this is handled within the `/chat` endpoint.

### Defined Tools

1.  **`calculator`**: 
    - **Purpose**: To evaluate simple mathematical expressions.
    - **Arguments**: `expression: str` (e.g., "(5 + 3) * 2")
    - **Action**: Executes the expression using `eval()` and returns the result in the `answer` field.

2.  **`create_graph`**: 
    - **Purpose**: To generate data for an interactive Plotly chart.
    - **Arguments**: 
        - `data: str` (A JSON string for the Plotly `data` array)
        - `layout: str` (A JSON string for the Plotly `layout` object)
    - **Action**: The AI model itself is responsible for generating the data points and structure for the graph. The backend parses these JSON strings and forwards them to the frontend in the `plotlyGraph` field.

3.  **`table`**:
    - **Purpose**: To display data in a tabular format.
    - **Arguments**:
        - `headers: str` (A JSON string for the table header array)
        - `rows: str` (A JSON string for the array of rows)
    - **Action**: Parses the JSON strings and forwards them to the frontend in the `tableData` field.

### How to Add a New Tool

1.  **Define the Tool**: In `main.py`, add a new dictionary to the `tools` list. Define the `name`, `description`, and `parameters` according to the [OpenAI tool-use specification](https://platform.openai.com/docs/guides/function-calling).

2.  **Update Response Model**: If the new tool produces a new type of output (like a graph or table), add a corresponding optional field to the `ChatResponse` Pydantic model.

3.  **Implement Handler Logic**: In the `/chat` endpoint, add a new `elif function_name == "your_new_tool_name":` block inside the `if ai_message.tool_calls:` section. This block should:
    a. Parse the arguments from `function_args`.
    b. Perform the necessary actions for the tool.
    c. Return a `ChatResponse` object containing the results.

4.  **Update Frontend**: The frontend will need to be updated to handle the new data field and render the output accordingly.
