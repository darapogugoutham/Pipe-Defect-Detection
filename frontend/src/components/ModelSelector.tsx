const models = [
  { id: "yolov5", name: "YOLOv5", note: "Fast backend inference" },
  { id: "tfod", name: "TFOD", note: "TensorFlow baseline" },
  { id: "tflite", name: "TFLite", note: "Edge deployment" },
  { id: "tfjs", name: "TFJS", note: "Browser profile" }
];

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function ModelSelector({ value, onChange }: Props) {
  return (
    <div className="model-grid">
      {models.map((model) => (
        <button
          className={`model-option ${value === model.id ? "selected" : ""}`}
          key={model.id}
          type="button"
          onClick={() => onChange(model.id)}
        >
          <strong>{model.name}</strong>
          <span>{model.note}</span>
        </button>
      ))}
    </div>
  );
}
