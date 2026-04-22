import { Icons } from "../../lib/icons";

/**
 * Displays a 5-star rating with filled/unfilled stars.
 * @param {number} rating — value 0-5
 * @param {number} [size=14] — icon size in px
 */
export default function StarRating({ rating, size = 14 }) {
  return (
    <div style={{ display: "flex", gap: "2px" }}>
      {[1, 2, 3, 4, 5].map(i => (
        <Icons.Star key={i} size={size} filled={i <= Math.round(rating)} />
      ))}
    </div>
  );
}
