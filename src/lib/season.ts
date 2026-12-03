/** December in Accra, where the shop sells. */
export function isDecember(now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Accra", month: "numeric" }).format(now) === "12";
}

export const CHRISTMAS_LINE = "Celebrate Christmas with confidence. Stay fresh. Stay protected.";
