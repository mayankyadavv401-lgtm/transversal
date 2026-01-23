# Backend - Compliance Document Classifier

This directory contains the backend worker and documentation for the Compliance project.

## Components
- **`document_classifier_worker.py`**: The main Python script that listens to Firestore, processes documents using AI, and updates their status.
- **`Discovery Agent/`**: Contains data/logs related to the discovery agent.
- **`BACKEND_INTEGRATION.md`**: Detailed architecture documentation.

## Setup

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Service Account Key**:
   Ensure you have the `service-account-key.json` file in this directory. This file is required to authenticate with Firebase and Google Cloud.

3. **Run the Worker**:
   ```bash
   python document_classifier_worker.py
   ```
