from app.services.ollama_service import OllamaService

from app.core.prompts import EXCEL_PROMPT


class ExcelService:

    @staticmethod
    def generate(prompt):

        final_prompt = EXCEL_PROMPT.format(
            prompt=prompt
        )

        return OllamaService.generate(
            final_prompt
        )