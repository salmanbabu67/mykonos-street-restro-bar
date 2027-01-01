import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { Picture } from "@/components/site/Media";
import { DietMark, SectionHeading } from "@/components/site/SectionHeading";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { img } from "@/lib/media";
import {
  barMenu,
  filterBar,
  filterFood,
  foodMenu,
  type BarItem,
  type FoodItem,
} from "@/lib/menu-data";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

interface MenuSearch {
  tab?: "bar";
  veg?: true;
  q?: string;
}

const TITLE = "Menu | Mykonos Street, Coimbatore";
const DESCRIPTION =
  "The Mykonos Street food and bar menu: mezze, small plates, pide, grills, mains, desserts, signature cocktails, zero proofs and spirits. Prices in INR, taxes extra.";

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): MenuSearch => {
    const out: MenuSearch = {};
    if (search["tab"] === "bar") out.tab = "bar";
    if (search["veg"] === true || search["veg"] === "true") out.veg = true;
    const q = search["q"];
    if (typeof q === "string" && q.trim() !== "") out.q = q.slice(0, 60);
    return out;
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function FoodRow({ item }: { item: FoodItem }) {
  return (
    <li className="border-b py-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
        <h3 className="flex items-start gap-2.5 font-sans text-lg font-medium tracking-normal text-foreground normal-case">
          <span className="mt-1.5 flex shrink-0 gap-1">
            {item.diet === "both" ? (
              <>
                <DietMark diet="veg" />
                <DietMark diet="nonveg" />
              </>
            ) : (
              <DietMark diet={item.diet} />
            )}
          </span>
          <span className="min-w-0">{item.name}</span>
        </h3>
        <p className="whitespace-nowrap text-primary">{item.price}</p>
      </div>
      {item.desc ? <p className="mt-1.5 text-base text-muted-foreground">{item.desc}</p> : null}
      {item.note ? <p className="mt-1.5 text-base text-terracotta">{item.note}</p> : null}
    </li>
  );
}

function BarRow({ item }: { item: BarItem }) {
  return (
    <li className="border-b py-4">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
        <h3 className="min-w-0 font-sans text-lg font-medium tracking-normal text-foreground normal-case">
          {item.name}
        </h3>
        <p className="whitespace-nowrap text-primary">{item.price}</p>
      </div>
      {item.desc ? <p className="mt-1.5 text-base text-muted-foreground">{item.desc}</p> : null}
    </li>
  );
}

function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const tab = search.tab === "bar" ? "bar" : "food";
  const vegOnly = search.veg === true;
  const [query, setQuery] = useState(search.q ?? "");

  const update = (next: { tab?: "food" | "bar"; veg?: boolean; q?: string }) => {
    const nextTab = next.tab ?? tab;
    const nextVeg = next.veg ?? vegOnly;
    const nextQ = next.q ?? query;
    const out: MenuSearch = {};
    if (nextTab === "bar") out.tab = "bar";
    if (nextVeg) out.veg = true;
    if (nextQ.trim() !== "") out.q = nextQ;
    void navigate({ to: "/menu", search: out, replace: true, resetScroll: false });
  };

  const food = filterFood(foodMenu, { vegOnly, query });
  const bar = filterBar(barMenu, query);
  const categories = tab === "food" ? food : bar;
  const highlights =
    tab === "food"
      ? foodMenu.flatMap((c) => c.items).filter((i) => i.photo)
      : barMenu.flatMap((c) => c.items).filter((i) => i.photo);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 lg:px-10 lg:pt-32 lg:pb-28">
      <SectionHeading as="h1" eyebrow="Mediterranean and beyond" title="The menu">
        <p>All prices are in Indian Rupees. Taxes extra, as applicable.</p>
      </SectionHeading>

      <div role="tablist" aria-label="Menu" className="mt-8 inline-flex rounded-full border border-primary p-1">
        {(["food", "bar"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            onClick={() => update({ tab: t })}
            className={cn(
              "h-11 rounded-full px-8 text-sm tracking-[0.18em] uppercase transition-colors",
              tab === t ? "bg-primary text-primary-foreground" : "text-primary",
            )}
          >
            {t === "food" ? "Food" : "Bar"}
          </button>
        ))}
      </div>

      {tab === "bar" ? (
        <p role="note" className="mt-6 max-w-2xl border-l-2 border-terracotta pl-4 text-base">
          Alcohol is served only to guests of legal drinking age. Please drink responsibly. Our
          standard measure is 30 ml for spirits and liqueurs, 150 ml for wines.
        </p>
      ) : (
        <p className="mt-6 max-w-2xl text-base text-muted-foreground">
          Every dish is cooked fresh when you order; please allow a minimum of 25 minutes. Tell
          your server about any allergies or dietary preferences before ordering.
        </p>
      )}

      <section aria-label="Highlights" className="mt-10">
        <h2 className="eyebrow mb-4 font-sans">Highlights</h2>
        <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 lg:mx-0 lg:px-0">
          {highlights.map((item) =>
            item.photo ? (
              <li key={item.name} className="w-40 shrink-0 snap-start lg:w-48">
                <Picture
                  image={img[item.photo]}
                  alt={`${item.name} at Mykonos Street`}
                  className="arch aspect-3/4 w-full border border-primary object-cover"
                />
                <p className="mt-2 text-base leading-snug">{item.name}</p>
                <p className="text-base text-primary">₹{item.price}</p>
              </li>
            ) : null,
          )}
        </ul>
      </section>

      <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex">
        <div className="relative min-w-0 sm:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-primary" />
          <Input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              update({ q: e.target.value });
            }}
            placeholder={tab === "food" ? "Search dishes" : "Search drinks"}
            aria-label={tab === "food" ? "Search dishes" : "Search drinks"}
            className="h-12 rounded-full pl-11 text-base md:text-base"
          />
        </div>
        {tab === "food" ? (
          <label className="flex min-h-11 shrink-0 cursor-pointer items-center gap-3">
            <Switch checked={vegOnly} onCheckedChange={(on) => update({ veg: on })} />
            <span className="flex items-center gap-2">
              <DietMark diet="veg" /> Veg only
            </span>
          </label>
        ) : null}
      </div>

      <div className="mt-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        {/* Phone: sticky chips. Desktop: sticky list on the left. */}
        <nav
          aria-label="Menu categories"
          className="sticky top-16 z-20 -mx-5 border-b bg-background/95 px-5 py-3 backdrop-blur-sm lg:top-28 lg:mx-0 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto lg:border-0 lg:bg-transparent lg:p-0"
        >
          <ul className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-col lg:gap-0">
            {categories.map((cat) => (
              <li key={cat.id} className="shrink-0">
                <a
                  href={`#${cat.id}`}
                  className="flex h-11 items-center rounded-full border border-primary px-4 text-sm whitespace-nowrap text-primary transition-colors hover:bg-primary hover:text-primary-foreground lg:h-auto lg:min-h-10 lg:rounded-none lg:border-0 lg:border-l lg:text-base lg:whitespace-normal lg:text-foreground lg:hover:bg-transparent lg:hover:text-primary"
                >
                  {cat.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 lg:mt-0">
          {categories.length === 0 ? (
            <p className="py-10 text-muted-foreground">
              Nothing on the menu matches “{query}”. Try another word.
            </p>
          ) : null}
          {tab === "food"
            ? food.map((cat) => (
                <section key={cat.id} id={cat.id} className="scroll-mt-36 pb-12 lg:scroll-mt-32">
                  <h2 className="text-2xl text-primary lg:text-3xl">{cat.title}</h2>
                  {cat.intro ? <p className="mt-2 text-base text-muted-foreground">{cat.intro}</p> : null}
                  <ul className="mt-3 md:grid md:grid-cols-2 md:gap-x-12">
                    {cat.items.map((item) => (
                      <FoodRow key={item.name} item={item} />
                    ))}
                  </ul>
                </section>
              ))
            : bar.map((cat) => (
                <section key={cat.id} id={cat.id} className="scroll-mt-36 pb-12 lg:scroll-mt-32">
                  <h2 className="text-2xl text-primary lg:text-3xl">{cat.title}</h2>
                  {cat.intro ? <p className="mt-2 text-base text-muted-foreground">{cat.intro}</p> : null}
                  <ul className="mt-3 md:grid md:grid-cols-2 md:gap-x-12">
                    {cat.items.map((item) => (
                      <BarRow key={item.name} item={item} />
                    ))}
                  </ul>
                </section>
              ))}
          <p className="text-base text-muted-foreground">Taxes extra, as applicable.</p>
        </div>
      </div>
      <div className="mt-12 flex flex-col items-center gap-3 border-t border-primary/20 pt-8 text-center">
        <Picture image={img.gourmetSageLogo} alt="Gourmet Sage" className="h-auto w-20" />
        <p className="text-sm text-muted-foreground">{site.consultant.credit}</p>
      </div>
    </div>
  );
}
