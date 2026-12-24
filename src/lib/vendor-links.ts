/** The city pickers in the header open the venues page for that city. */
export const venuesInCity = (city: string) =>
  city === "All Cities" ? "/venues" : `/venues?city=${encodeURIComponent(city)}`;
