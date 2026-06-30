import { UploadCloud } from "lucide-react";
import { useDropzone } from "react-dropzone";

type Props = {
  file: File | null;
  onFile: (file: File) => void;
};

export function UploadDropzone({ file, onFile }: Props) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [".jpg", ".jpeg", ".png"] },
    maxFiles: 1,
    onDrop: (accepted) => accepted[0] && onFile(accepted[0])
  });

  return (
    <div {...getRootProps({ className: `dropzone ${isDragActive ? "active" : ""}` })}>
      <input {...getInputProps()} />
      <UploadCloud size={28} />
      <strong>{file ? file.name : "Upload CCTV pipe image"}</strong>
      <span>JPG, JPEG, or PNG</span>
    </div>
  );
}
