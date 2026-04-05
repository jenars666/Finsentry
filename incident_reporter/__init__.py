"""
Shield Matrix - FIR Generator Package
=======================================

Generates Fraud Incident Records from investigation dossiers with
graph-derived context and regulatory-compliant templates.

Modules:
    models     -- SARReport Pydantic model.
    templates  -- FIR section rendering functions.
    generator  -- SARGenerator (orchestrates the full pipeline).
"""

from incident_reporter.models import SARReport
from incident_reporter.generator import SARGenerator

__all__ = ["SARReport", "SARGenerator"]
