# 🛡️ Shield Matrix

### Advanced Cyber-Financial Intelligence Environment

![Python](https://img.shields.io/badge/backend-Python/FastAPI-cyan)
![React](https://img.shields.io/badge/frontend-React-teal)
![AI Analytics](https://img.shields.io/badge/Intelligence-Graph%26ML-darkgreen)

Welcome to **Shield Matrix**, an enterprise-grade cyber-financial analysis platform designed to identify, trace, and halt sophisticated financial anomalies and laundering operations in real-time.

---

## 🚀 System Architectural Overview

Shield Matrix ingests raw telemetry and processes it across a multi-stage deterministic pipeline. This allows analysts to visualize threats on a Command Center Dashboard, providing deeply contextual, explainable incident reports.

When raw data feeds enter the platform, they hit the **Anomaly Engine**. Using isolation topologies mixed with feature-attributed machine learning models, suspicious activity is given an immediate risk profile. Connections are then automatically mapped into interactive threat graphs.

## 🔑 Key Capabilities

### 1. The Anomaly Engine
Powered by isolation forests and attribute-based ML inference, the framework isolates obscure outliers faster than standard heuristic rule-sets. 

### 2. Threat Topology Graphs 
A robust network graph interface that untangles complex transfer chains. Uncover shell clusters, cyclical fund rotation (round-tripping), and structured smurfing rings seamlessly through degree centrality mapping.

### 3. Investigation Dossier Manager
Investigators do not work on abstract data alone; they build unified **Investigation Dossiers**. Every incident is linked to real entity profiles, documented chronologically into clear case files.

### 4. Fraud Incident Record (FIR) Generation
Rather than spending hours writing reports, the system automatically synthesizes the technical data, threat graph vectors, and anomaly scores into compliance-ready **FIR Reports** (Fraud Incident Records).

---

## ⚙️ Quick Start Installation

1. **Environment Setup**
    ```bash
    python -m venv env
    # Windows
    env\Scripts\activate
    # Mac/Linux
    source env/bin/activate
    ```

2. **Backend Dependencies**
    ```bash
    pip install -r requirements.txt
    uvicorn api.main:app --reload
    ```
    *API connects to port 8000.*

3. **Frontend Boot sequence**
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
    *Dashboard interface launches at port 5173.*

## 🔒 Confidentiality 
Built for hackathon scenarios, **Shield Matrix** features a robust dark-themed corporate UI suited for the elite security analyst.

---
*Powered by Next-Gen Analytics and Reactive Graph Computing.*
