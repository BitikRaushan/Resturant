import requests


class OllamaService:

    URL = "http://localhost:11434/api/generate"

    @staticmethod
    def generate(prompt, model="qwen:latest"):

        response = requests.post(
            OllamaService.URL,
            json={
                "model": model,
                "prompt": prompt,
                "stream": False
            }
        )

        data = response.json()

        return data["response"]