import { resolve } from "node:path";
import { statSync } from "node:fs";

const groups = [
  {
    title: "Geography & population",
    files: [
      ["regions", "Regions"],
      ["districts", "Districts"],
      ["population-and-geography", "Population and geography"],
      ["cities-and-towns", "Cities and towns"],
      ["district-capitals", "District capital candidates"],
    ],
  },
  {
    title: "Local administration",
    files: [
      ["lower-administrative-units", "Administrative hierarchy"],
      ["counties", "Counties"],
      ["sub-counties", "Sub-counties"],
      ["parishes", "Parishes"],
      ["villages", "Villages"],
    ],
  },
  {
    title: "Currency & tourism",
    files: [
      ["currency", "Uganda shilling"],
      ["national-parks-and-tourism-sites", "National parks and tourism sites"],
    ],
  },
];

export const catalogue = groups.map((group) => ({
  title: group.title,
  files: group.files.map(([slug, title]) => {
    const filename = `uganda-${slug}.json`;
    const path = resolve("data", filename);
    return {
      title,
      filename,
      path,
      url: `/data/${filename}`,
      bytes: statSync(path).size,
    };
  }),
}));
export const datasets = catalogue.flatMap((group) => group.files);
export const number = (value: number) => value.toLocaleString("en-UG");
