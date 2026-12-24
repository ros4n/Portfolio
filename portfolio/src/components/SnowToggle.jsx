import { Snowflake } from "lucide-react";

export default function SnowToggle({ snow }) {
  if (!snow.available) return null;
  const label = snow.falling ? "Stop the snow" : "Let it snow";
  return (
    <button
      type="button"
      onClick={snow.toggle}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-lg theme-toggle"
    >
      <Snowflake size={17} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
