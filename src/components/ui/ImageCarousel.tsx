import { useState, useRef } from "react";
import { Icons } from "../../lib/icons";

interface ImageCarouselProps {
  images: string[];
  onWishlist: () => void;
  wishlisted: boolean;
  rating: number;
  reviews: number;
}

function ImageCarousel({ images, onWishlist, rating, reviews }: ImageCarouselProps) {
  const [idx, setIdx] = useState(0);
  const [hovering, setHovering] = useState(false);
  const touchStartX = useRef(0);

  return (
    <div
      className="img-carousel"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const diff = touchStartX.current - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          if (diff > 0 && idx < images.length - 1) setIdx(idx + 1);
          else if (diff < 0 && idx > 0) setIdx(idx - 1);
        }
      }}
    >
      <div
        className="carousel-track"
        style={{ transform: `translateX(-${idx * 100}%)` }}
      >
        {images.map((img, i) => (
          <div key={i} className="carousel-slide">
            <img src={img} alt={`Hotel view ${i + 1}`} loading="lazy" />
          </div>
        ))}
      </div>

      <button
        className="wishlist-btn"
        onClick={(e) => {
          e.stopPropagation();
          onWishlist();
        }}
        aria-label="Add to wishlist"
      >
        <Icons.Heart size={18} />
      </button>

      <button
        className="reviews-btn"
        onClick={(e) => e.stopPropagation()}
      >
        <Icons.Star size={12} /> {rating}{" "}
        <span className="reviews-btn-count">({reviews})</span>
      </button>

      <div className="img-counter">
        {idx + 1}/{images.length}
      </div>

      {hovering && idx > 0 && (
        <button
          className="carousel-nav carousel-prev"
          onClick={(e) => {
            e.stopPropagation();
            setIdx(idx - 1);
          }}
        >
          <Icons.ChevronLeft size={18} />
        </button>
      )}

      {hovering && idx < images.length - 1 && (
        <button
          className="carousel-nav carousel-next"
          onClick={(e) => {
            e.stopPropagation();
            setIdx(idx + 1);
          }}
        >
          <Icons.ChevronRight size={18} />
        </button>
      )}

      <div className="carousel-dots">
        {images.map((_, i) => (
          <span key={i} className={`dot ${i === idx ? "active" : ""}`} />
        ))}
      </div>
    </div>
  );
}

export default ImageCarousel;
