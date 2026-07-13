from app.services.ollama_service import OllamaService
from app.core.prompts import VISUALIZATION_PROMPT


class VisualizationService:

    @staticmethod
    def generate(prompt):

        final_prompt = VISUALIZATION_PROMPT.format(
            prompt=prompt
        )

        return OllamaService.generate(
            final_prompt
        )