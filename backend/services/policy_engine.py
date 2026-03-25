from typing import Dict, Any


def apply_policy(risk_level: str, risk_score: int, options: Dict[str, Any]) -> str:
    """
    Determine the action to take based on risk level and user options.
    Returns: 'blocked' | 'masked' | 'allowed'
    """
    block_high_risk = options.get("block_high_risk", True)
    mask = options.get("mask", True)

    if block_high_risk and risk_level == "critical":
        return "blocked"

    if block_high_risk and risk_level == "high" and risk_score >= 10:
        return "blocked"

    if mask and risk_score > 0:
        return "masked"

    return "allowed"
