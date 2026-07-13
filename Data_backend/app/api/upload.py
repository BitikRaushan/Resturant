from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File
from app.core.dataset_store import DATASETS

from pathlib import Path

from app.services.upload_service import UploadService

router = APIRouter()


@router.post("/upload")
async def upload_dataset(
    file: UploadFile = File(...)
):

    upload_dir = Path("app/storage/uploads")

    upload_dir.mkdir(
        parents=True,
        exist_ok=True
    )

    file_path = upload_dir / file.filename

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    metadata = UploadService.process_file(
        str(file_path)
    )
    # Save dataset information in memory
    DATASETS[metadata["dataset_id"]] = {
        "columns": metadata["columns"],
        "filename": file.filename
    }

    return {
        "filename": file.filename,
        **metadata
    }
    