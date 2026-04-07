from pydantic import BaseModel, Field
from typing import List, Optional


class MealNutrition(BaseModel):
    calories: int = Field(ge=0)
    protein: int = Field(ge=0)
    carbs: int = Field(ge=0)
    fat: int = Field(ge=0)
    fiber: int = Field(ge=0)


class Meal(BaseModel):
    name: str
    description: str
    difficulty: str
    time: str
    servings: int = Field(ge=1)
    steps: List[str]
    nutrition: MealNutrition
    tips: str


class MealRequest(BaseModel):
    ingredients: List[str] = Field(min_length=1)


class MealResponse(BaseModel):
    meals: List[Meal]


class Dish(BaseModel):
    name: str
    description: str
    healthScore: int = Field(ge=0, le=100)
    calories: int = Field(ge=0)
    pros: List[str]
    cons: List[str]
    recommendation: str


class OrderRequest(BaseModel):
    restaurant: str = Field(min_length=1)
    craving: str = Field(min_length=1)


class OrderResponse(BaseModel):
    dishes: List[Dish]


class FoodEntry(BaseModel):
    date: str
    meals: List[str]
    score: int = Field(ge=0, le=4)


class InsightRequest(BaseModel):
    foodLog: List[FoodEntry]


class InsightResponse(BaseModel):
    tip: str
    weeklyScore: int = Field(ge=0, le=100)
    trend: str
    encouragement: str
