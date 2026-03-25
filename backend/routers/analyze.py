import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import JSONResponse
from typing import Optional
import json

from models.schemas import AnalyzeRequest, AnalyzeResponse, Finding, AnalysisOptions
from utils.detection import detect_patterns, mask_content, calculate_risk
from utils.file_parser import extract_text_from_file
from services.ai_service import generate_ai_insights
from services.policy_engine import apply_policy

router = APIRouter()


@router.post("/analyze", response_model=AnalyzeResponse)
async def analyze_text(request: AnalyzeRequest):
    """Analyze text/chat/sql/log content submitted as JSON."""
    return await _run_analysis(
        content=request.content,
        input_type=request.input_type,
        options=request.options.model_dump() if request.options else {}
    )


@router.post("/analyze/file")
async def analyze_file(
    file: UploadFile = File(...),
    mask: bool = Form(True),
    block_high_risk: bool = Form(True),
    log_analysis: bool = Form(True),
):
    """Analyze an uploaded file (PDF, DOCX, TXT, LOG)."""
    file_bytes = await file.read()
    content = extract_text_from_file(file.filename or "upload.txt", file_bytes)

    if not content.strip():
        raise HTTPException(status_code=400, detail="Could not extract text from file.")

    # Determine input type from extension
    ext = (file.filename or "").lower().rsplit(".", 1)[-1]
    input_type = "log" if ext in ("log",) else "file"

    options = {"mask": mask, "block_high_risk": block_high_risk, "log_analysis": log_analysis}
    return await _run_analysis(content=content, input_type=input_type, options=options)


async def _run_analysis(content: str, input_type: str, options: dict) -> AnalyzeResponse:
    """Core analysis pipeline: detect → risk → AI → policy."""

    # 1. Pattern Detection
    raw_findings = detect_patterns(content)

    # 2. Risk Calculation
    risk_info = calculate_risk(raw_findings)
    risk_score = risk_info["score"]
    risk_level = risk_info["level"]

    # 3. AI Insights
    ai_result = generate_ai_insights(content, raw_findings, input_type, risk_level)

    # 4. Policy Engine
    action = apply_policy(risk_level, risk_score, options)

    # 5. Masking (if applicable)
    masked_content = None
    if options.get("mask", True) and raw_findings:
        masked_content = mask_content(content)

    # Convert findings to schema
    findings = [
        Finding(
            type=f["type"],
            value=f.get("value"),
            risk=f["risk"],
            line=f.get("line"),
            description=f.get("description")
        )
        for f in raw_findings
    ]

    return AnalyzeResponse(
        summary=ai_result["summary"],
        content_type=input_type,
        findings=findings,
        risk_score=risk_score,
        risk_level=risk_level,
        action=action,
        insights=ai_result["insights"],
        masked_content=masked_content
    )
