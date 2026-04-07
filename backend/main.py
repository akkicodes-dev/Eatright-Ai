from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import meals, orders, insights

app = FastAPI(
    title="EatRight AI API",
    description="India's smartest food intelligence backend powered by Gemini AI",
    version="1.0.0",
)

# CORS — allow Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://*.run.app",  # Cloud Run domains
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(meals.router)
app.include_router(orders.router)
app.include_router(insights.router)


@app.get("/")
async def root():
    return {
        "name": "EatRight AI API",
        "version": "1.0.0",
        "status": "healthy",
        "endpoints": [
            "POST /api/meals/generate",
            "POST /api/orders/analyze",
            "POST /api/insights/analyze",
        ],
    }


@app.get("/health")
async def health_check():
    return {"status": "ok"}
