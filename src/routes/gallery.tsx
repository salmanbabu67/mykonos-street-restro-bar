import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Picture } from "@/components/site/Media";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { img, type ImgKey } from "@/lib/media";
import { cn } from "@/lib/utils";

const CATEGORIES = ["Space", "Food", "Drinks", "Nights"] as const;
type Category = (typeof CATEGORIES)[number];

interface Shot {
  photo: ImgKey;
  alt: string;
  cat: Category;
}

const SHOTS: Shot[] = [
  { photo: "rooftopDay", cat: "Space", alt: "The rooftop by day with white pergola, blue tiles and woven chairs" },
  { photo: "blueStaircase", cat: "Space", alt: "Blue staircase with blue shutters and plants" },
  { photo: "signWall", cat: "Space", alt: "Lit Mykonos Street sign on a cream wall" },
  { photo: "entranceHall", cat: "Space", alt: "Entrance hall with arched doors and terrazzo floor" },
  { photo: "pergolaSeating", cat: "Space", alt: "Tables under the white pergola" },
  { photo: "entranceLogo", cat: "Space", alt: "Mykonos Street logo on an arched panel at the entrance" },
  { photo: "barCounter", cat: "Space", alt: "Woven bar stools at the rooftop counter" },
  { photo: "stickyChickenBites", cat: "Food", alt: "Sticky Chicken Bites with pomegranate" },
  { photo: "rasElHanoutLambChops", cat: "Food", alt: "Ras El Hanout Lamb Chops with grilled vegetables" },
  { photo: "labnehFigCheesecake", cat: "Food", alt: "Labneh and Fig Cheesecake on a blue patterned plate" },
  { photo: "baklavaTresLeches", cat: "Food", alt: "Baklava Tres Leches" },
  { photo: "chocolateLavaCake", cat: "Food", alt: "Chocolate Lava Cake with vanilla ice cream" },
  { photo: "lemonBasilPannaCotta", cat: "Food", alt: "Lemon and Basil Panna Cotta" },
  { photo: "stickyDatePudding", cat: "Food", alt: "Sticky Date Pudding with vanilla ice cream" },
  { photo: "hibiscusEmber", cat: "Drinks", alt: "Hibiscus Ember cocktail" },
  { photo: "lycheeEmber", cat: "Drinks", alt: "Lychee Ember cocktail with basil" },
  { photo: "barrelAndSalt", cat: "Drinks", alt: "Barrel & Salt cocktail" },
  { photo: "mykonosGold", cat: "Drinks", alt: "Mykonos Gold cocktail" },
  { photo: "lampsDusk", cat: "Nights", alt: "Lanterns glowing along the rooftop at dusk" },
  { photo: "nightSeating", cat: "Nights", alt: "Rooftop seating at night with city lights" },
  { photo: "djNight", cat: "Nights", alt: "DJ at the decks at night" },
];

const TITLE = "Gallery | Mykonos Street, Coimbatore";
const DESCRIPTION =
  "Photos of Mykonos Street, the Greek rooftop restobar at Ginger Hotel, Coimbatore: the space, the food, the drinks and the nights.";

export const Route = createFileRoute("/gallery")({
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
  component: GalleryPage,
});

function GalleryPage() {
  const [cat, setCat] = useState<Category | "All">("All");
  const [open, setOpen] = useState<Shot | null>(null);
  const shots = cat === "All" ? SHOTS : SHOTS.filter((s) => s.cat === cat);

  return (
    <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 lg:px-10 lg:pt-32 lg:pb-28">
      <SectionHeading as="h1" eyebrow="Gallery" title="A look around the street" />

      <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={cn(
              "h-11 shrink-0 rounded-full border border-primary px-5 text-sm tracking-[0.16em] uppercase transition-colors",
              cat === c ? "bg-primary text-primary-foreground" : "text-primary",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 columns-2 gap-4 md:columns-3 lg:columns-4 lg:gap-6">
        {shots.map((shot) => (
          <li key={shot.photo} className="mb-4 break-inside-avoid lg:mb-6">
            <button
              type="button"
              onClick={() => setOpen(shot)}
              aria-label={`Enlarge photo: ${shot.alt}`}
              className="block w-full cursor-zoom-in overflow-hidden rounded-sm border"
            >
              <Picture image={img[shot.photo]} alt={shot.alt} className="h-auto w-full" />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="w-auto max-w-[94vw] gap-3 p-3 sm:max-w-[94vw]">
          {open ? (
            <>
              <img
                src={img[open.photo].src}
                width={img[open.photo].w}
                height={img[open.photo].h}
                alt={open.alt}
                className="mx-auto h-auto max-h-[80vh] w-auto max-w-full"
              />
              <DialogTitle className="font-sans text-base font-normal tracking-normal normal-case">
                {open.alt}
              </DialogTitle>
              <DialogDescription className="sr-only">{open.cat} photo, enlarged</DialogDescription>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
