from fastapi import APIRouter

from app.schemas.recommendation import (
    RecommendationRequest,
    RecommendationResponse,
)

from recommendation_engine.pipeline import analyze_textile

router = APIRouter(
    prefix="/recommendation",
    tags=["Recommendation Engine"],
)


@router.post(
    "/analyze",
    response_model=RecommendationResponse,
)
def recommendation(
    request: RecommendationRequest,
):

    result = analyze_textile(
        material=request.material,
        damage_level=request.damage_level,
        contamination=request.contamination,
    )

    return result