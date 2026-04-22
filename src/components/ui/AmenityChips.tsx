import { useIsMobile } from "../../hooks/useIsMobile";

interface AmenityChipsProps {
  amenities: string[];
}

function AmenityChips({ amenities }: AmenityChipsProps) {
  const mobile = useIsMobile();
  const max = mobile ? 4 : 5;
  const visible = amenities.slice(0, max);
  const hidden = amenities.length - visible.length;

  return (
    <div className="amenity-chips">
      {visible.map((a, i) => (
        <span key={i} className="amenity-chip">
          {a}
        </span>
      ))}
      {hidden > 0 && (
        <span className="amenity-chip more">+{hidden}</span>
      )}
    </div>
  );
}

export default AmenityChips;
