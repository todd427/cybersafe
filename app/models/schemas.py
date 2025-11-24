from typing import List, Optional, Dict, Any
from pydantic import BaseModel

class ScenarioState(BaseModel):
    """Track progress through a scenario."""
    scenario_id: str
    user_responses: List[str] = []
    ai_responses: List[str] = []
    red_flags_detected: List[str] = []
    score: int = 0
    completed: bool = False

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    session_id: str

class SessionStartRequest(BaseModel):
    scenario_id: str
    session_id: str

class ScenarioResponse(BaseModel):
    id: str
    title: str
    introduction: str
    category: str

class StartScenarioResponse(BaseModel):
    ok: bool
    scenario: ScenarioResponse
    initial_message: str
    adversary: str

class ScenarioStatusResponse(BaseModel):
    active: bool
    scenario_id: Optional[str] = None
    red_flags_detected: int = 0
    red_flags_required: int = 0
    red_flags_found: int = 0
    all_detected_flags: List[str] = []

class ScenarioCompleteResponse(BaseModel):
    score: int
    passed: bool
    red_flags_detected: List[str]
    red_flags_total: int
    success_criteria_met: List[str]
    success_criteria_total: List[str]
    feedback: str
    learning_objectives: List[str]
