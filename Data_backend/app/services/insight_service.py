from app.services.ollama_service import OllamaService
from app.core.prompts import INSIGHT_PROMPT


class InsightService:

    @staticmethod
    def generate(prompt):

        final_prompt = INSIGHT_PROMPT.format(
            prompt=prompt
        )

        return OllamaService.generate(
            final_prompt
        )