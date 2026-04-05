"""
Shield Matrix - Investigation Dossier Manager Package
====================================================

Converts raw fraud alerts, graph insights, and transaction data into
structured investigation dossiers ready for analyst review.

Modules:
    builder  -- CaseBuilder (group, expand, score, evidence).
    models   -- Pydantic output models (Case, Evidence, RiskIndicator).
"""

from dossier_manager.models import Case, Evidence, RiskIndicator
from dossier_manager.builder import CaseBuilder

__all__ = [
    "CaseBuilder",
    "Case",
    "Evidence",
    "RiskIndicator",
]
