import os
import json
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-1.5-flash")

SAFETY_SETTINGS = [
    {"category": "HARM_CATEGORY_HARASSMENT", "threshold": "BLOCK_NONE"},
    {"category": "HARM_CATEGORY_HATE_SPEECH", "threshold": "BLOCK_NONE"},
    {"category": "HARM_CATEGORY_SEXUALLY_EXPLICIT", "threshold": "BLOCK_NONE"},
    {"category": "HARM_CATEGORY_DANGEROUS_CONTENT", "threshold": "BLOCK_NONE"},
]


def _parse_json(text: str) -> dict:
    """Extract JSON from model response, handling markdown code blocks."""
    text = text.strip()
    if text.startswith("```"):
        lines = text.split("\n")
        # Remove first and last line (```json and ```)
        lines = lines[1:]
        if lines and lines[-1].strip() == "```":
            lines = lines[:-1]
        text = "\n".join(lines)
    return json.loads(text)


async def generate_meals(ingredients: list[str]) -> dict:
    prompt = f"""You are an expert Indian chef and nutritionist. Given these ingredients: {', '.join(ingredients)}

Generate 2-3 creative Indian meal recipes that can be made with these ingredients (you can assume basic pantry staples like salt, oil, spices are available).

Return ONLY valid JSON in this exact format (no markdown, no explanation):
{{
  "meals": [
    {{
      "name": "Recipe Name",
      "description": "Brief appetizing description",
      "difficulty": "Easy" | "Medium" | "Hard",
      "time": "e.g. 30 mins",
      "servings": 2,
      "steps": ["Step 1...", "Step 2...", "Step 3..."],
      "nutrition": {{
        "calories": 350,
        "protein": 15,
        "carbs": 45,
        "fat": 12,
        "fiber": 6
      }},
      "tips": "A helpful cooking tip"
    }}
  ]
}}

Make recipes authentic, practical, and delicious. Nutrition values should be realistic estimates per serving."""

    response = await model.generate_content_async(
        prompt, safety_settings=SAFETY_SETTINGS
    )
    return _parse_json(response.text)


async def analyze_orders(restaurant: str, craving: str) -> dict:
    prompt = f"""You are a nutrition expert analyzing restaurant menus in India.

Restaurant/Cuisine: {restaurant}
Craving: {craving}

Suggest 5-6 dishes that might be available at this restaurant/cuisine type. Rank them by health score (0-100).

Return ONLY valid JSON in this exact format (no markdown, no explanation):
{{
  "dishes": [
    {{
      "name": "Dish Name",
      "description": "Brief description",
      "healthScore": 75,
      "calories": 400,
      "pros": ["High protein", "Good fiber"],
      "cons": ["High sodium"],
      "recommendation": "Great choice for a balanced meal"
    }}
  ]
}}

Be realistic about calories. Health scores: 70+ = healthy (green), 40-69 = moderate (yellow), <40 = avoid (red).
Order dishes by healthScore descending."""

    response = await model.generate_content_async(
        prompt, safety_settings=SAFETY_SETTINGS
    )
    return _parse_json(response.text)


async def analyze_diet(food_log: list[dict]) -> dict:
    meals_summary = []
    for entry in food_log[:14]:
        meals_summary.append(f"- {entry['date']}: {', '.join(entry['meals'])}")

    meals_text = "\n".join(meals_summary) if meals_summary else "No meals logged yet"

    prompt = f"""You are a friendly AI nutritionist for an Indian user.

Here is their recent food log:
{meals_text}

Analyze their eating patterns and provide personalized advice.

Return ONLY valid JSON in this exact format (no markdown, no explanation):
{{
  "tip": "One specific, actionable nutrition tip based on their eating pattern",
  "weeklyScore": 72,
  "trend": "Brief analysis of their eating trend (improving, declining, steady)",
  "encouragement": "A motivating message to keep them going"
}}

Be warm, specific, and reference actual foods from their log. Weekly score should be 0-100 based on diet quality."""

    response = await model.generate_content_async(
        prompt, safety_settings=SAFETY_SETTINGS
    )
    return _parse_json(response.text)
