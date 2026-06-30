# PipeVision AI

CCTV Pipe Defect Detection & Visual Inspection Platform

PipeVision AI is a full-stack visual inspection platform for sewer and pipeline CCTV images. It accepts inspection imagery, runs defect detection, draws annotated bounding boxes, stores inspection history, compares model performance, and exports inspection reports.

## Features

- Upload JPG, JPEG, or PNG pipe inspection images.
- Run demo inference through YOLOv5, TensorFlow Object Detection, TFLite, or TFJS model profiles.
- Return defect class, confidence, bounding box coordinates, severity, inference latency, and annotated output.
- Track dashboard metrics, inspection history, defect distribution, and model benchmarks.
- Export a report-friendly JSON payload for each inspection.
- Dockerized FastAPI backend, React + TypeScript frontend, and PostgreSQL service.

## Architecture

```text
React + TypeScript frontend
  -> FastAPI REST API
  -> SQLAlchemy database models
  -> Inference service
  -> Pillow/OpenCV-ready annotation layer
  -> Stored uploads, outputs, predictions, reports
```

The MVP uses deterministic demo detections so the product can run without a trained model file. The service boundary is ready for YOLOv5, TensorFlow SavedModel, and TFLite adapters.

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, Recharts, React Dropzone, Axios
- Backend: Python, FastAPI, SQLAlchemy, Pydantic, Pillow
- ML-ready: YOLOv5, TensorFlow Object Detection, TFLite, TFJS, OpenCV
- Deployment: Docker Compose, PostgreSQL, GitHub Actions

## Project Structure

```text
backend/     FastAPI API, database models, services, tests
frontend/    React dashboard and inspection workflow
ml/          Dataset, training, evaluation, and export placeholders
.github/     CI workflow
```

## Run Locally

Backend:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Docker:

```bash
docker compose up --build
```

## API

- `POST /api/inspections` - upload image and run inspection
- `GET /api/inspections` - list inspection history
- `GET /api/inspections/{id}` - retrieve one inspection
- `DELETE /api/inspections/{id}` - delete an inspection
- `GET /api/models/benchmarks` - model comparison metrics
- `GET /api/reports/{id}` - JSON inspection report
- `GET /api/dashboard` - aggregate dashboard metrics

## Model Integration Roadmap

1. Replace `DemoInferenceAdapter` with a YOLOv5 adapter loading `backend/models/yolov5_best.pt`.
2. Add TFOD and TFLite adapters behind the same `run_inference` service contract.
3. Persist benchmark runs from evaluation scripts into `model_benchmarks`.
4. Add MP4 support by extracting frames and storing frame-level detections.

## Resume Bullet

Built PipeVision AI, a full-stack CCTV pipe inspection platform using FastAPI, PostgreSQL, React, TypeScript, YOLOv5-ready inference services, and image annotation workflows to detect defects and generate visual inspection reports.
