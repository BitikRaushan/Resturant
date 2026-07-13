from app.services.ollama_service import OllamaService
from app.core.prompts import POWERBI_PROMPT


class PowerBIService:

    @staticmethod
    def generate(prompt):

        final_prompt = POWERBI_PROMPT.format(
            prompt=prompt
        )

        return OllamaService.generate(
            final_prompt
        )