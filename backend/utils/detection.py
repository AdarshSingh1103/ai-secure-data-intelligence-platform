import re
from typing import List, Dict, Any

# Regex patterns for sensitive data
PATTERNS = {
    "email": {
        "regex": r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+",
        "risk": "low",
        "description": "Email address detected"
    },
    "phone": {
        "regex": r"(\+?\d{1,3}[\s\-]?)?(\(?\d{3}\)?[\s\-]?)?\d{3}[\s\-]?\d{4}",
        "risk": "low",
        "description": "Phone number detected"
    },
    "api_key": {
        "regex": r"(api[_\-]?key|apikey|api_secret)[\"'\s:=]+([a-zA-Z0-9\-_]{16,})",
        "risk": "high",
        "description": "API key exposed"
    },
    "sk_key": {
        "regex": r"sk-[a-zA-Z0-9\-_]{20,}",
        "risk": "high",
        "description": "Secret key (sk-) pattern detected"
    },
    "password": {
        "regex": r"(password|passwd|pwd)[\"'\s:=]+\S+",
        "risk": "critical",
        "description": "Password in plain text"
    },
    "token": {
        "regex": r"(token|auth[_\-]?token|bearer)[\"'\s:=]+([a-zA-Z0-9\-_.]{16,})",
        "risk": "high",
        "description": "Auth token detected"
    },
    "jwt": {
        "regex": r"eyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]+",
        "risk": "high",
        "description": "JWT token detected"
    },
    "aws_key": {
        "regex": r"AKIA[0-9A-Z]{16}",
        "risk": "critical",
        "description": "AWS Access Key detected"
    },
    "secret": {
        "regex": r"(secret|secret[_\-]?key)[\"'\s:=]+\S+",
        "risk": "high",
        "description": "Secret value detected"
    },
    "stack_trace": {
        "regex": r"(Traceback|at \w+\.\w+:\d+|NullPointerException|StackOverflowError|Exception in thread)",
        "risk": "medium",
        "description": "Stack trace / error detail leaked"
    },
    "ip_address": {
        "regex": r"\b(?:\d{1,3}\.){3}\d{1,3}\b",
        "risk": "low",
        "description": "IP address found"
    },
    "credit_card": {
        "regex": r"\b(?:\d[ \-]?){13,16}\b",
        "risk": "critical",
        "description": "Possible credit card number"
    },
    "private_key": {
        "regex": r"-----BEGIN (RSA |EC )?PRIVATE KEY-----",
        "risk": "critical",
        "description": "Private key block detected"
    },
    "database_url": {
        "regex": r"(mysql|postgres|mongodb|redis|sqlite):\/\/[^\s\"']+",
        "risk": "critical",
        "description": "Database connection string found"
    },
    "brute_force": {
        "regex": r"(failed login|authentication failed|invalid password|login attempt)",
        "risk": "high",
        "description": "Possible brute-force / auth attack pattern"
    }
}

RISK_SCORES = {
    "low": 1,
    "medium": 3,
    "high": 5,
    "critical": 10
}


def detect_patterns(content: str) -> List[Dict[str, Any]]:
    """Run all regex patterns against content, return list of findings."""
    findings = []
    lines = content.split("\n")
    seen = set()  # deduplicate same type per line

    for line_num, line in enumerate(lines, start=1):
        for pattern_type, pattern_info in PATTERNS.items():
            matches = re.findall(pattern_info["regex"], line, re.IGNORECASE)
            if matches:
                key = f"{pattern_type}:{line_num}"
                if key not in seen:
                    seen.add(key)
                    match_val = matches[0] if isinstance(matches[0], str) else matches[0][-1]
                    # Mask value for safety
                    masked = _mask_value(str(match_val))
                    findings.append({
                        "type": pattern_type,
                        "value": masked,
                        "risk": pattern_info["risk"],
                        "line": line_num,
                        "description": pattern_info["description"]
                    })
    return findings


def mask_content(content: str) -> str:
    """Return content with all sensitive data masked."""
    masked = content
    for pattern_type, pattern_info in PATTERNS.items():
        masked = re.sub(
            pattern_info["regex"],
            f"[MASKED:{pattern_type.upper()}]",
            masked,
            flags=re.IGNORECASE
        )
    return masked


def calculate_risk(findings: List[Dict[str, Any]]) -> Dict[str, Any]:
    """Calculate overall risk score and level."""
    if not findings:
        return {"score": 0, "level": "low"}

    score = sum(RISK_SCORES.get(f["risk"], 1) for f in findings)

    if score >= 15:
        level = "critical"
    elif score >= 8:
        level = "high"
    elif score >= 4:
        level = "medium"
    else:
        level = "low"

    return {"score": score, "level": level}


def _mask_value(value: str) -> str:
    if len(value) <= 6:
        return "***"
    return value[:3] + "***" + value[-3:]
