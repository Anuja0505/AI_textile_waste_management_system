"""
constants.py

Static knowledge base for the Recommendation Engine.
Contains material properties, recycling methods,
environmental impact factors and scoring constants.
"""

# ==========================================================
# MATERIAL DATABASE
# ==========================================================

MATERIAL_DATABASE = {

    "cotton": {
        "recyclable": True,
        "biodegradable": True,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Mechanical Recycling",
        "water_saved": 2700,
        "co2_saved": 2.3
    },

    "polyester": {
        "recyclable": True,
        "biodegradable": False,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Chemical Recycling",
        "water_saved": 120,
        "co2_saved": 3.8
    },

    "wool": {
        "recyclable": True,
        "biodegradable": True,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Fiber Recycling",
        "water_saved": 950,
        "co2_saved": 2.5
    },

    "silk": {
        "recyclable": True,
        "biodegradable": True,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Fabric Reuse",
        "water_saved": 1400,
        "co2_saved": 2.0
    },

    "linen": {
        "recyclable": True,
        "biodegradable": True,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Mechanical Recycling",
        "water_saved": 1800,
        "co2_saved": 2.1
    },

    "nylon": {
        "recyclable": True,
        "biodegradable": False,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Chemical Recycling",
        "water_saved": 300,
        "co2_saved": 3.4
    },

    "acrylic": {
        "recyclable": True,
        "biodegradable": False,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Mechanical Recycling",
        "water_saved": 250,
        "co2_saved": 3.0
    },

    "rayon": {
        "recyclable": True,
        "biodegradable": True,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Fiber Recycling",
        "water_saved": 2100,
        "co2_saved": 2.2
    },

    "denim": {
        "recyclable": True,
        "biodegradable": True,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Mechanical Recycling",
        "water_saved": 2500,
        "co2_saved": 2.6
    },

    "mixed_fabric": {
        "recyclable": False,
        "biodegradable": False,
        "reuse": True,
        "upcycle": True,
        "recycling_method": "Material Separation",
        "water_saved": 800,
        "co2_saved": 1.8
    }

}

# ==========================================================
# DAMAGE LEVELS
# ==========================================================

DAMAGE_LEVEL = {

    "none": 0,
    "minor": 1,
    "moderate": 2,
    "major": 3

}

# ==========================================================
# CONTAMINATION
# ==========================================================

CONTAMINATION = {

    "clean": 0,
    "light": 1,
    "medium": 2,
    "heavy": 3

}

# ==========================================================
# SCORE WEIGHTS
# ==========================================================

SCORE_WEIGHTS = {

    "recyclability": 0.35,
    "condition": 0.20,
    "reuse": 0.20,
    "environment": 0.15,
    "processing": 0.10

}