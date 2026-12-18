import districtData from "../../data/uganda-districts.json";
export { districtData };
export const districts = [...districtData.districts].sort((a, b) =>
  a.name.localeCompare(b.name, "en"),
);
export const regions = [...new Set(districts.map((d) => d.region))].sort();
export const slug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
