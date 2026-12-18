import currency from "../../data/uganda-currency.json";

export { currency };
export const currencyGroups = [
  {
    kind: "banknotes",
    name: "Banknotes",
    item: "Banknote",
    designs: currency.denomination_designs.banknotes_2010_series,
  },
  {
    kind: "coins",
    name: "Coins",
    item: "Coin",
    designs: currency.denomination_designs.coins,
  },
];
