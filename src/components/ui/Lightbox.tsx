import { useState } from "react";

interface LightboxProps {
  images: string[];
  startIdx: number;
  onClose: () => void;
}

function Lightbox({ images, startIdx, onClose }: LightboxProps) {
  const [idx, setIdx] = useState(startIdx);

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          &#10005;
        </button>

        <img
          src={images[idx]}
          alt={`Gallery ${idx + 1}`}
          className="lightbox-img"
        />

        <div className="lightbox-nav">
          <button
            disabled={idx === 0}
            onClick={() => setIdx(idx - 1)}
            className="lb-arrow"
          >
            &#8249;
          </button>

          <span className="lb-counter">
            {idx + 1} / {images.length}
          </span>

          <button
            disabled={idx === images.length - 1}
            onClick={() => setIdx(idx + 1)}
            className="lb-arrow"
          >
            &#8250;
          </button>
        </div>
      </div>
    </div>
  );
}

export default Lightbox;
