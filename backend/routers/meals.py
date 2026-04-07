from fastapi import APIRouter, HTTPException
from models.schemas import MealRequest, MealResponse
from services.gemini_service import generate_meals

router = APIRouter(prefix="/api/meals", tags=["meals"])


@router.post("/generate", response_model=MealResponse)
async def create_meals(request: MealRequest):
    try:
        result = await generate_meals(request.ingredients)
        return MealResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate meals: {str(e)}")
