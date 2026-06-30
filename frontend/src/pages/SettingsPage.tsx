export function SettingsPage() {
  return (
    <section className="page-stack">
      <div className="section-heading">
        <span className="eyebrow">Configuration</span>
        <h2>Inspection settings</h2>
      </div>
      <div className="settings-grid">
        <label className="setting-row">
          <span>Default confidence threshold</span>
          <input type="number" min="0" max="1" step="0.05" defaultValue="0.4" />
        </label>
        <label className="setting-row">
          <span>Show low severity detections</span>
          <input type="checkbox" defaultChecked />
        </label>
        <label className="setting-row">
          <span>Default model profile</span>
          <select defaultValue="yolov5">
            <option value="yolov5">YOLOv5</option>
            <option value="tfod">TFOD</option>
            <option value="tflite">TFLite</option>
            <option value="tfjs">TFJS</option>
          </select>
        </label>
      </div>
    </section>
  );
}
