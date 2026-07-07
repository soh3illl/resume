import { useState } from "react";
import { Camera } from "./icons";

// Image with an on-brand placeholder underneath. If the photo fails to load,
// the img is dropped and the themed placeholder shows through — so a broken
// URL never becomes a broken-image icon.
export function Figure({
  src,
  alt,
  label = "Photo",
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  loading?: "lazy" | "eager";
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`figure ${className}`}>
      <div className="figure-ph">
        <Camera width={26} height={26} />
        <span>{label}</span>
      </div>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setFailed(true)}
          className="figure-img"
        />
      )}
    </div>
  );
}
