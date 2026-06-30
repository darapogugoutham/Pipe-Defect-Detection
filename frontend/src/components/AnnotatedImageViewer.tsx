import { assetUrl } from "../services/api";

export function AnnotatedImageViewer({ title, url }: { title: string; url?: string | null }) {
  return (
    <figure className="image-viewer">
      <figcaption>{title}</figcaption>
      {url ? <img src={assetUrl(url)} alt={title} /> : <div className="image-placeholder">Awaiting image</div>}
    </figure>
  );
}
