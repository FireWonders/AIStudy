from openai import OpenAI
from dotenv import load_dotenv
import os


# Base Settings
load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

## Calling System-Prompt.md file
system_prompt = open("System-Prompt.md", "r", encoding="utf-8").read()

client = OpenAI(
    api_key=GEMINI_API_KEY,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)
user_prompt = str()

def ai_response(system_prompt=system_prompt, user_prompt=user_prompt): 
    response = client.chat.completions.create(
        model="gemini-2.5-flash",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt},
        ])
    return response.choices[0].message.content

if __name__ == "__main__":
    user_prompt = input("User Prompt: ")
    print(ai_response(system_prompt=system_prompt, user_prompt=user_prompt))