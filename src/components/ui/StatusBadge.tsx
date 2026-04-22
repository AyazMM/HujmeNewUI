const STATUS_STYLES = {
  Pending: "u-bdg-warn",
  Confirmed: "u-bdg-ok",
  Verified: "u-bdg-ok",
  "Docs Submitted": "u-bdg-blue",
  Uploaded: "u-bdg-blue",
  Completed: "u-bdg-ok",
  Active: "u-bdg-ok",
  Inactive: "u-bdg-gray",
};

/**
 * Shared status badge used across agent pages.
 * @param {string} status — status text to display
 */
export default function StatusBadge({ status }) {
  const cls = STATUS_STYLES[status] || "u-bdg-gray";
  return (
    <span className={`u-bdg ${cls}`}>
      <span className="u-bdg-dot" />
      {status}
    </span>
  );
}
