"""
rules.py

Contains decision rules for textile waste recommendations.
"""

from recommendation_engine.constants import MATERIAL_DATABASE


def get_recommendation(material, damage_level, contamination):

    material = material.lower()

    if material not in MATERIAL_DATABASE:
        return {
            "recommendation": "Manual Inspection",
            "reason": "Unknown material."
        }

    material_info = MATERIAL_DATABASE[material]

    # ---------------------------------------------
    # Heavy contamination
    # ---------------------------------------------
    if contamination == "heavy":

        return {
            "recommendation": "Industrial Recovery",
            "reason": "Heavy contamination detected."
        }

    # ---------------------------------------------
    # Good condition
    # ---------------------------------------------
    if damage_level == "none":

        return {
            "recommendation": "Reuse",
            "reason": "Fabric is in excellent condition."
        }

    # ---------------------------------------------
    # Minor damage
    # ---------------------------------------------
    if damage_level == "minor":

        return {
            "recommendation": "Repair & Reuse",
            "reason": "Minor repair can extend product life."
        }

    # ---------------------------------------------
    # Moderate damage
    # ---------------------------------------------
    if damage_level == "moderate":

        if material_info["recyclable"]:

            return {
                "recommendation": material_info["recycling_method"],
                "reason": "Material can be recycled."
            }

        else:

            return {
                "recommendation": "Upcycling",
                "reason": "Material is better suited for upcycling."
            }

    # ---------------------------------------------
    # Major damage
    # ---------------------------------------------
    if damage_level == "major":

        if material_info["recyclable"]:

            return {
                "recommendation": material_info["recycling_method"],
                "reason": "Severe damage. Recycling recommended."
            }

        return {
            "recommendation": "Dispose",
            "reason": "Material cannot be recovered efficiently."
        }

    return {
        "recommendation": "Manual Inspection",
        "reason": "Unable to determine recommendation."
    }