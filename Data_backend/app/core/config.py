from pydantic_settings import BaseSettings


class Settings(BaseSettings):

    APP_NAME: str
    OLLAMA_MODEL: str
    UPLOAD_DIR: str

    class Config:
        env_file = ".env"


settings = Settings()