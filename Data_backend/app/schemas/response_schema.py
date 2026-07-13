from pydantic import BaseModel


class GenerateResponse(BaseModel):
    mode: str
    content: str