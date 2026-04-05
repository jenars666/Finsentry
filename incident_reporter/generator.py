"""
Shield Matrix - FIR Report Generator
======================================

Generates Fraud Incident Records (SARs) from investigation dossiers
and graph-derived context.

The generator orchestrates the full FIR creation pipeline:

1. **Retrieve** graph context via :class:`~graph_rag.retriever.GraphRetriever`.
2. **Build** structured narrative context via
   :class:`~graph_rag.context_builder.ContextBuilder`.
3. **Render** FIR sections using templates from
   :mod:`incident_reporter.templates`.
4. **Assemble** the final :class:`SARReport`.

Usage::

    from incident_reporter.generator import SARGenerator

    generator = SARGenerator(graph, analyzer)
    report = generator.generate_sar(case, transactions)
"""

from __future__ import annotations

import uuid
from typing import Optional, Sequence

import networkx as nx

from dossier_manager.models import Case
from anomaly_engine.models import DetectionResult
from graph_engine.analyzer import GraphAnalyzer
from graph_rag.context_builder import ContextBuilder, InvestigationContext
from graph_rag.retriever import GraphRetriever
from ingestion.schema import NormalizedTransaction
from incident_reporter import templates
from incident_reporter.models import SARReport
from utils.logging import get_logger

logger = get_logger("incident_reporter.generator")


class SARGenerator:
    """Generates Fraud Incident Records from investigation dossiers.

    Orchestrates graph retrieval, context building, and template rendering
    to produce a structured :class:`SARReport`.

    Args:
        graph:    Transaction NetworkX DiGraph.
        analyzer: A configured :class:`GraphAnalyzer` instance.
    """

    def __init__(
        self,
        graph: nx.DiGraph,
        analyzer: GraphAnalyzer,
    ) -> None:
        self._graph = graph
        self._analyzer = analyzer
        self._retriever = GraphRetriever(graph, analyzer)
        self._context_builder = ContextBuilder()

    def generate_sar(
        self,
        case: Case,
        transactions: Sequence[NormalizedTransaction],
        fraud_results: Optional[Sequence[DetectionResult]] = None,
    ) -> SARReport:
        """Generate a complete FIR report for an investigation dossier.

        Args:
            case:          The investigation dossier to report on.
            transactions:  Full transaction dataset.
            fraud_results: Optional fraud detection results for enrichment.

        Returns:
            A :class:`SARReport` populated with all sections.
        """
        # 1. Retrieve graph context
        retrieved = self._retriever.retrieve(case, transactions, fraud_results)

        # 2. Build investigation context
        ctx = self._context_builder.build_context(retrieved, case)

        # 3. Render FIR sections
        report = self._assemble_report(ctx, case, transactions)

        logger.info(
            "Generated FIR %s for case %s (risk=%.4f)",
            report.report_id,
            case.dossier_id,
            case.risk_score,
        )
        return report

    def generate_multiple(
        self,
        cases: Sequence[Case],
        transactions: Sequence[NormalizedTransaction],
        fraud_results: Optional[Sequence[DetectionResult]] = None,
    ) -> list[SARReport]:
        """Generate FIR reports for multiple cases.

        Args:
            cases:         Investigation cases.
            transactions:  Full transaction dataset.
            fraud_results: Optional fraud detection results.

        Returns:
            List of :class:`SARReport` instances.
        """
        reports = []
        for case in cases:
            report = self.generate_sar(case, transactions, fraud_results)
            reports.append(report)
        logger.info("Generated %d FIR reports", len(reports))
        return reports

    # ------------------------------------------------------------------
    # Internal
    # ------------------------------------------------------------------

    def _assemble_report(
        self,
        ctx: InvestigationContext,
        case: Case,
        transactions: Sequence[NormalizedTransaction],
    ) -> SARReport:
        """Assemble a SARReport from rendered template sections."""
        report_id = f"FIR-{uuid.uuid4().hex[:8].upper()}"

        # Compute jurisdictions from case transactions
        case_txn_ids = set(case.transactions)
        jurisdictions: set[str] = set()
        total_amount = 0.0
        for txn in transactions:
            if txn.transaction_id in case_txn_ids:
                jurisdictions.add(txn.origin_country)
                jurisdictions.add(txn.destination_country)
                total_amount += txn.amount

        return SARReport(
            report_id=report_id,
            dossier_id=case.dossier_id,
            subject_entity=case.primary_entity,
            suspicious_activity_description=templates.suspicious_activity_description(ctx, case),
            transaction_summary=templates.transaction_evidence(ctx, case),
            evidence_summary=templates.subject_information(ctx, case),
            risk_assessment=templates.risk_summary(ctx, case),
            recommended_action=templates.recommended_action(ctx, case),
            entities_involved=[case.primary_entity] + list(case.related_entities),
            jurisdictions=sorted(jurisdictions),
            total_amount=total_amount,
            risk_score=case.risk_score,
        )
