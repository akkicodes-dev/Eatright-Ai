from fastapi import APIRouter, HTTPException
from models.schemas import OrderRequest, OrderResponse
from services.gemini_service import analyze_orders

router = APIRouter(prefix="/api/orders", tags=["orders"])


@router.post("/analyze", response_model=OrderResponse)
async def analyze_order(request: OrderRequest):
    try:
        result = await analyze_orders(request.restaurant, request.craving)
        return OrderResponse(**result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to analyze dishes: {str(e)}")
