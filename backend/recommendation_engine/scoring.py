"""
scoring.py

Calculates textile waste scores.
"""

from recommendation_engine.constants import (
    MATERIAL_DATABASE,
    SCORE_WEIGHTS,
)


def calculate_scores(
    material,
    damage_level,
    contamination
):

    material = material.lower()

    if material not in MATERIAL_DATABASE:

        return {
            "status": "error",
            "message": "Unknown material."
        }

    material_info = MATERIAL_DATABASE[material]

    # -----------------------------
    # Recyclability
    # -----------------------------

    recyclability = 100 if material_info["recyclable"] else 30

    # -----------------------------
    # Condition Score
    # -----------------------------

    condition_scores = {

        "none": 100,
        "minor": 80,
        "moderate": 50,
        "major": 20

    }

    condition = condition_scores.get(
        damage_level,
        50
    )

    # -----------------------------
    # Reuse Score
    # -----------------------------

    reuse = 100 if material_info["reuse"] else 20

    # -----------------------------
    # Environmental Benefit
    # -----------------------------

    environment = min(
        material_info["co2_saved"] * 25,
        100
    )

    # -----------------------------
    # Processing Feasibility
    # -----------------------------

    contamination_scores = {

        "clean": 100,
        "light": 80,
        "medium": 50,
        "heavy": 20

    }

    processing = contamination_scores.get(
        contamination,
        50
    )

    # -----------------------------
    # Circularity Score
    # -----------------------------

    circularity = (

        recyclability * SCORE_WEIGHTS["recyclability"] +

        condition * SCORE_WEIGHTS["condition"] +

        reuse * SCORE_WEIGHTS["reuse"] +

        environment * SCORE_WEIGHTS["environment"] +

        processing * SCORE_WEIGHTS["processing"]

    )

    return {

        "recyclability_score": round(recyclability, 2),

        "condition_score": round(condition, 2),

        "reuse_score": round(reuse, 2),

        "environment_score": round(environment, 2),

        "processing_score": round(processing, 2),

        "circularity_score": round(circularity, 2)

    }

if __name__ == "__main__":

    result = calculate_scores(

        material="cotton",

        damage_level="minor",

        contamination="clean"

    )

    print(result)