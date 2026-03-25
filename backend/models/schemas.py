from pydantic import BaseModel
from typing import List, Optional, Any


class AnalysisOptions(BaseModel):
    mask: bool = True
    block_high_risk: bool = True
    log_analysis: bool = True


class AnalyzeRequest(BaseModel):
    input_type: str  # text | file | sql | chat | log
    content: str
    options: Optional[AnalysisOptions] = AnalysisOptions()


class Finding(BaseModel):
    type: str
    value: Optional[str] = None
    risk: str  # low | medium | high | critical
    line: Optional[int] = None
    description: Optional[str] = None


class AnalyzeResponse(BaseModel):
    summary: str
    content_type: str
    findings: List[Finding]
    risk_score: int
    risk_level: str  # low | medium | high | critical
    action: str  # masked | blocked | allowed
    insights: List[str]
    masked_content: Optional[str] = None
