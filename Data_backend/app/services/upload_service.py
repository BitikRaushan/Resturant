import uuid
import pandas as pd
import duckdb
from pathlib import Path

from app.core.config import settings


class UploadService:

    @staticmethod
    def process_file(file_path):

        if file_path.endswith(".csv"):
            df = pd.read_csv(file_path)

        else:
            df = pd.read_excel(file_path)

        return {
            "dataset_id": str(uuid.uuid4()),
            "rows": len(df),
            "columns": list(df.columns)
        }