"""
Shield Matrix - Fraud Detection Package
=======================================

Machine-learning and rule-based fraud detection for financial transactions.

Modules:
    features  -- Feature extraction and matrix building.
    detector  -- FraudDetector (Isolation Forest + Random Forest).
    models    -- Pydantic output models (FraudScore, DetectionResult).
"""

from anomaly_engine.models import DetectionResult, FraudScore, RiskLevel
from anomaly_engine.detector import FraudDetector

__all__ = [
    "FraudDetector",
    "FraudScore",
    "DetectionResult",
    "RiskLevel",
]
