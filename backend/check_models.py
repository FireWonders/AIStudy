from google import genai
import load_dotenv

load_dotenv.load_dotenv()

#Gemini API 기반으로 LLM 응답 받기

client = genai.Client()

response = client.models.generate_content(
    model="gemini-2.5-flash",
    contents="Explain how AI works in a few words",
)

for chunk in response.text:
    print(chunk,end=" ")