from pydantic import BaseModel
from typing import Dict


class RecommendationRequest(BaseModel):
    material: str
    damage_level: str
    contamination: str


class RecommendationResponse(BaseModel):
    status: str
    material: str
    damage_level: str
    contamination: str

    recommendation: str
    reason: str
    recycling_method: str

    confidence: float

    recyclable: bool
    biodegradable: bool
    reuse_possible: bool
    upcycling_possible: bool

    sustainability: Dict

    scores: Dict