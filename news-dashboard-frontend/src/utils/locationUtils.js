export const getDisplayCity = (location) => {
  if (!location) return "Local";
  if (location.city === "National" || !location.city) {
    return location.region ?? "National";
  }
  return location.city;
};
