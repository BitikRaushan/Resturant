from pydantic import BaseModel


class GenerateRequest(BaseModel):
    mode: str
    prompt: str
    dataset_id: str | None = None