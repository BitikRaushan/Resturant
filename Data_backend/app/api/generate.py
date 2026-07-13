from fastapi import APIRouter
from app.utils.dataset_parser import get_dataset_columns

from app.schemas.generate_schema import GenerateRequest

from app.services.sql_service import SQLService
from app.services.excel_service import ExcelService
from app.services.powerbi_service import PowerBIService
from app.services.insight_service import InsightService
from app.services.visualization_service import VisualizationService

router = APIRouter()


@router.post("/generate")
async def generate(
    request: GenerateRequest
):

    mode = request.mode.lower()
    columns = []

    if request.dataset_id:

     columns = get_dataset_columns(
        request.dataset_id
    )

    if mode == "sql":

        result = SQLService.generate(
            request.prompt,
             columns
        )

    elif mode == "excel":

        result = ExcelService.generate(
            request.prompt
        )

    elif mode == "powerbi":

        result = PowerBIService.generate(
            request.prompt
        )

    elif mode == "visualization":

        result = VisualizationService.generate(
            request.prompt
        )

    elif mode == "insights":

        result = InsightService.generate(
            request.prompt
        )

    else:

        result = "Unsupported Mode"

    return {
        "mode": mode,
        "content": result
    }