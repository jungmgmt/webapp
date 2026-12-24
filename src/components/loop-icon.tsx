const paths = {
  owner:
    "M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM19 8v6M16 11h6",
  phone:
    "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm4 16h.01",
  sale: "M7 3h7l4 4v14H7V3Zm7 0v4h4M9 12h6M9 16h4",
  match: "M9 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm6 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM11 10.5l2 3",
  count: "M12 5v14M5 12h14",
  undo: "M3 12a9 9 0 1 0 3-6.7M3 4v5h5",
} as const;

export type LoopIconName = keyof typeof paths;

export function LoopIcon({ name }: { name: LoopIconName }) {
  return (
    <svg
      className="loop-icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
