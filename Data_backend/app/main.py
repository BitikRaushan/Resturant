from fastapi import FastAPI

from app.core.config import settings
from app.api.upload import router as upload_router
from app.api.generate import router as generate_router

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0"
)


@app.get("/")
def root():

    return {
        "message": "DataBridge AI Backend Running"
    }
app.include_router(
    upload_router,
    prefix="/api"
)
app.include_router(
    generate_router,
    prefix="/api"
)