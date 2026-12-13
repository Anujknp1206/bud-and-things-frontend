
type AnnouncementIconProps = {
  type?: string;
};

export default function AnnouncementIcon({
  type = "tag",
}: AnnouncementIconProps) {
  switch (type) {
    case "tag":
      return (
        <span className="gh-strip-icon" aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12V4h8l10 10-8 8z" />
            <circle cx="7.5" cy="8" r="1.4" />
          </svg>
        </span>
      );

    default:
      return null;
  }
}
