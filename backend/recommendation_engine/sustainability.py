"""
sustainability.py

Calculates environmental benefits of textile waste recommendations.
"""

from recommendation_engine.constants import MATERIAL_DATABASE


def calculate_sustainability(material, recommendation):

    material = material.lower()

    if material not in MATERIAL_DATABASE:

        return {
            "status": "error",
            "message": "Unknown material."
        }

    info = MATERIAL_DATABASE[material]

    water_saved = info["water_saved"]
    co2_saved = info["co2_saved"]

    landfill_diversion = recommendation != "Dispose"

    circular_economy = recommendation in [

        "Reuse",
        "Repair & Reuse",
        "Mechanical Recycling",
        "Chemical Recycling",
        "Fiber Recycling",
        "Fabric Reuse",
        "Upcycling"

    ]

    return {

        "water_saved_liters": water_saved,

        "co2_saved_kg": co2_saved,

        "landfill_diversion": landfill_diversion,

        "supports_circular_economy": circular_economy

    }

if __name__ == "__main__":

    result = calculate_sustainability(

        material="cotton",

        recommendation="Repair & Reuse"

    )

    print(result)