"""
pipeline.py

Master Recommendation Pipeline
"""

from recommendation_engine.recommender import generate_recommendation
from recommendation_engine.sustainability import calculate_sustainability
from recommendation_engine.scoring import calculate_scores


def analyze_textile(
    material,
    damage_level,
    contamination
):

    # Recommendation
    recommendation = generate_recommendation(
        material,
        damage_level,
        contamination
    )

    # Sustainability
    sustainability = calculate_sustainability(
        material,
        recommendation["recommendation"]
    )

    # Circularity Scores
    scores = calculate_scores(
        material,
        damage_level,
        contamination
    )

    # Final API Response
    response = {

        "status": "success",

        "material": recommendation["material"],

        "damage_level": recommendation["damage_level"],

        "contamination": recommendation["contamination"],

        "recommendation": recommendation["recommendation"],

        "reason": recommendation["reason"],

        "recycling_method": recommendation["recycling_method"],

        "confidence": recommendation["confidence"],

        "recyclable": recommendation["recyclable"],

        "biodegradable": recommendation["biodegradable"],

        "reuse_possible": recommendation["reuse_possible"],

        "upcycling_possible": recommendation["upcycling_possible"],

        "sustainability": sustainability,

        "scores": scores

    }

    return response


if __name__ == "__main__":

    result = analyze_textile(

        material="cotton",

        damage_level="minor",

        contamination="clean"

    )

    from pprint import pprint

    pprint(result)