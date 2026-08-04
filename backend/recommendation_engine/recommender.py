"""
recommender.py

Main Recommendation Engine
"""

from recommendation_engine.rules import get_recommendation
from recommendation_engine.constants import MATERIAL_DATABASE


def generate_recommendation(
    material,
    damage_level,
    contamination
):

    material = material.lower()

    recommendation = get_recommendation(
        material,
        damage_level,
        contamination
    )

    material_info = MATERIAL_DATABASE.get(material)

    if material_info is None:

        return {
            "status": "error",
            "message": "Unknown material."
        }

    response = {

        "status": "success",

        "material": material.title(),

        "damage_level": damage_level.title(),

        "contamination": contamination.title(),

        "recommendation": recommendation["recommendation"],

        "reason": recommendation["reason"],

        "recycling_method": material_info["recycling_method"],

        "recyclable": material_info["recyclable"],

        "biodegradable": material_info["biodegradable"],

        "reuse_possible": material_info["reuse"],

        "upcycling_possible": material_info["upcycle"],

        "confidence": 0.95

    }

    return response

if __name__ == "__main__":

    result = generate_recommendation(
        material="cotton",
        damage_level="minor",
        contamination="clean"
    )

    print(result)