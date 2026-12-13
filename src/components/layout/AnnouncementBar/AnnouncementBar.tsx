
import AnnouncementIcon from "./AnnouncementIcon";

type Announcement = {
  id: number;
  message: string;
};

const announcements: Announcement[] = [
  {
    id: 1,
    message: "USE HELLO10 FOR 10% OFF YOUR FIRST ORDER",
  },
  {
    id: 2,
    message: "EARN 5% BACK IN BUD POINTS ON EVERY ORDER",
  },
];

function AnnouncementGroup({
  items,
  duplicate = false,
}: {
  items: Announcement[];
  duplicate?: boolean;
}) {
  return (
    <div
      className="gh-strip-group"
      aria-hidden={duplicate ? true : undefined}
    >
      {items.map((announcement, index) => (
        <span
          className="gh-strip-item"
          key={`${announcement.id}-${index}`}
        >
          {announcement.message}
          <AnnouncementIcon type="tag" />
        </span>
      ))}
    </div>
  );
}

export default function AnnouncementBar() {
  if (announcements.length === 0) return null;

  // Repeat announcements to create a longer scrolling track.
  const repeatedAnnouncements = Array.from(
    { length: 4 },
    (_, index) =>
      announcements.map((item) => ({
        ...item,
       id: item.id,
      }))
  ).flat();

  return (
    <div className="gh-strip offers" aria-label="Store announcements">
      <div className="gh-strip-track">
        <AnnouncementGroup items={repeatedAnnouncements} />

        <AnnouncementGroup
          items={repeatedAnnouncements}
          duplicate
        />
      </div>
    </div>
  );
}
