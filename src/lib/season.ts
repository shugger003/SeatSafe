/** December in Accra, where the shop sells. */
export function isDecember(now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Accra", month: "numeric" }).format(now) === "12";
}
