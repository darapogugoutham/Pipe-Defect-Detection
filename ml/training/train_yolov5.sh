#!/usr/bin/env bash
set -euo pipefail

python train.py \
  --img 320 \
  --batch 16 \
  --epochs 100 \
  --data ml/dataset/data.yaml \
  --weights yolov5s.pt \
  --name pipe_defect_yolov5s
