import os
import json
from typing import List, Dict, Any
import anthropic

client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))


def generate_ai_insights(
    content: str,
    findings: List[Dict[str, Any]],
    input_type: str,
    risk_level: str
) -> Dict[str, Any]:
    """
    Call Claude API to generate AI-powered insights from the content and findings.
    Returns summary and insight list.
    """
    findings_summary = json.dumps(findings[:20], indent=2)  # limit to first 20 findings
    content_preview = content[:3000]  # limit content for token efficiency

    prompt = f"""You are a security analyst AI. Analyze the following {input_type} content and findings.

CONTENT PREVIEW:
{content_preview}

DETECTED FINDINGS (from pattern scanning):
{findings_summary}

OVERALL RISK LEVEL: {risk_level}

Respond ONLY in JSON with this exact format:
{{
  "summary": "One concise sentence describing what was found in this content",
  "insights": [
    "Specific security insight 1",
    "Specific security insight 2",
    "Specific security insight 3"
  ]
}}

Rules:
- Be specific, not generic (e.g. 'API key sk-pro*** found on line 3' not 'sensitive data found')
- insights should be 2-5 items, each actionable
- summary must be under 20 words
- Return ONLY valid JSON, no markdown
"""

    try:
        response = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=600,
            messages=[{"role": "user", "content": prompt}]
        )
        raw = response.content[0].text.strip()
        # Strip markdown fences if present
        raw = raw.replace("```json", "").replace("```", "").strip()
        result = json.loads(raw)
        return {
            "summary": result.get("summary", "Analysis complete."),
            "insights": result.get("insights", [])
        }
    except json.JSONDecodeError:
        return {
            "summary": f"{input_type.capitalize()} analyzed. Risk level: {risk_level}.",
            "insights": [f"Detected {len(findings)} potential issues.", "Review findings for details."]
        }
    except Exception as e:
        return {
            "summary": f"Analysis complete. {len(findings)} findings detected.",
            "insights": [f"Pattern scan found {len(findings)} issues at {risk_level} risk."]
        }
