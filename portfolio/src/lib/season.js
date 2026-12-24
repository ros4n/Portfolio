/**
 * The Christmas edition runs from 1 December to 6 January, by the visitor's
 * clock, then the site goes back to normal by itself. To see it at any other
 * time add ?season=christmas to the address; ?season=off shows the usual site.
 */
function current() {
  const asked = new URLSearchParams(window.location.search).get("season");
  if (asked) return asked === "christmas";
  const now = new Date();
  return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 6);
}

export const christmas = current();

const today = new Date();
const newYear = today.getMonth() === 0 || (today.getMonth() === 11 && today.getDate() > 26);
export const greeting = `${newYear ? "Happy New Year" : "Merry Christmas"}, and thanks for stopping by.`;

if (christmas) document.documentElement.dataset.season = "christmas";
