import { describe, expect, it } from "vitest";

import { barMenu, filterFood, foodMenu } from "@/lib/menu-data";

const find = (name: string) => foodMenu.flatMap((c) => c.items).find((i) => i.name === name);

describe("menu", () => {
  it("keeps the owner's names and prices", () => {
    expect(find("Confit Garlic Hummus")?.price).toBe("310");
    expect(find("Mixed Grill Platter")?.price).toBe("1795");
    expect(find("Chukka Bowl")?.price).toBe("425 | 475");
    expect(foodMenu.flatMap((c) => c.items)).toHaveLength(78);
    const bar = barMenu.flatMap((c) => c.items);
    expect(bar.find((i) => i.name === "Hibiscus Ember")?.price).toBe("750");
    expect(bar.find((i) => i.name === "Cocao Wave")?.price).toBe("420");
  });

  it("veg only hides every non-veg dish", () => {
    const items = filterFood(foodMenu, { vegOnly: true, query: "" }).flatMap((c) => c.items);
    expect(items.every((i) => i.diet !== "nonveg")).toBe(true);
    expect(items.some((i) => i.name === "Falafel")).toBe(true);
    expect(items.some((i) => i.name === "Lamb Souvlaki")).toBe(false);
    expect(items.some((i) => i.name === "Thai Basil Rice Bowl")).toBe(false);
  });

  it("search finds dishes by name", () => {
    const items = filterFood(foodMenu, { vegOnly: false, query: "hummus" }).flatMap((c) => c.items);
    expect(items.map((i) => i.name)).toContain("Confit Garlic Hummus");
  });
});
