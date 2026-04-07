from fastapi import APIRouter, HTTPException
from models.schemas import InsightRequest, InsightResponse
from services.gemini_service import analyze_diet

router = APIRouter(prefix="/api/insights", tags=["insights"])


@router.post("/analyze", response_model=InsightResponse)
async def get_insight(request: InsightRequest):
    try:
        result = await analyze_diet([entry.model_dump() for entry in request.foodLog])
        return InsightResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze diet: {str(e)}")
