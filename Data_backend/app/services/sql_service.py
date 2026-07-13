from app.services.ollama_service import OllamaService
from app.core.prompts import SQL_PROMPT


class SQLService:

    @staticmethod
    def generate(prompt, columns=None):

        column_text = ""

        if columns:

            column_text = (
                "\nDataset Columns:\n"
                + "\n".join(columns)
            )

        final_prompt = SQL_PROMPT.format(
            prompt=f"{column_text}\n\nUser Request:\n{prompt}"
        )

        return OllamaService.generate(
            final_prompt
        )