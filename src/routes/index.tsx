import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, Music } from "lucide-react";

import { LoopVideo, Picture } from "@/components/site/Media";
import { Reveal } from "@/components/site/Reveal";
import { DietMark, SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { img, video, type ImgKey } from "@/lib/media";
import { barMenu, foodMenu, type FoodItem } from "@/lib/menu-data";
import { site } from "@/lib/site";

const TITLE = "Mykonos Street | Rooftop Restaurant in Coimbatore";
const DESCRIPTION =
  "A Greek rooftop restobar at Ginger Hotel, Avinashi Road. Mediterranean plates made to be shared, signature cocktails and DJ nights. Open 5 PM to 11 PM. Reserve a table.";

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Mykonos Street",
  description: DESCRIPTION,
  servesCuisine: ["Greek", "Mediterranean"],
  telephone: site.phoneTel,
  acceptsReservations: true,
  hasMap: site.mapLink,
  sameAs: [site.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Rooftop, Ginger Hotel, 574/2B2, 574/9, Avinashi Road, opposite Kovai Medical Center, Sitra",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641014",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "17:00",
      closes: "23:00",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(restaurantSchema) }],
  }),
  component: Home,
});

const allFood = foodMenu.flatMap((c) => c.items);
const allDrinks = barMenu.flatMap((c) => c.items);

function dish(name: string): FoodItem {
  const found = allFood.find((i) => i.name === name);
  if (!found) throw new Error(`Dish missing from menu: ${name}`);
  return found;
}

const SHARED = ["Sticky Chicken Bites", "Ras El Hanout Lamb Chops"].map(dish);
const DESSERTS = [
  "Sticky Date Pudding",
  "Labneh and Fig Cheesecake",
  "Baklava Tres Leches",
  "Chocolate Lava Cake",
  "Lemon and Basil Panna Cotta",
].map(dish);

const DRINKS: { name: string; line: string; photo: ImgKey }[] = [
  { name: "Hibiscus Ember", line: "The life of the party", photo: "hibiscusEmber" },
  { name: "Lychee Ember", line: "The social butterfly", photo: "lycheeEmber" },
  { name: "Barrel & Salt", line: "The mysterious one", photo: "barrelAndSalt" },
  { name: "Mykonos Gold", line: "The main character", photo: "mykonosGold" },
];

const SPACE: { photo: ImgKey; label: string; alt: string }[] = [
  { photo: "blueStaircase", label: "The blue staircase", alt: "Blue staircase with blue shutters and potted plants at Mykonos Street" },
  { photo: "signWall", label: "The sign wall", alt: "Lit Mykonos Street Greek Rooftop Restobar sign on a cream wall above planters" },
  { photo: "entranceHall", label: "The entrance", alt: "White entrance hall with arched doors and blue terrazzo floor" },
  { photo: "pergolaSeating", label: "Pergola seating", alt: "Tables and woven chairs under the white pergola" },
];

const wrap = "mx-auto max-w-7xl px-5 lg:px-10";
const swipe =
  "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 lg:mx-0 lg:grid lg:gap-8 lg:overflow-visible lg:px-0";
const card = "w-[76%] shrink-0 snap-center sm:w-[46%] lg:w-auto";

function DishCard({ item }: { item: FoodItem }) {
  return (
    <article className={card}>
      {item.photo ? (
        <Picture
          image={img[item.photo]}
          alt={`${item.name} at Mykonos Street`}
          className="aspect-4/3 w-full rounded-sm border object-cover"
        />
      ) : null}
      <h3 className="mt-4 flex items-center gap-2 text-lg text-foreground">
        {item.diet !== "both" ? <DietMark diet={item.diet} /> : null}
        <span className="min-w-0">{item.name}</span>
      </h3>
      {item.desc ? <p className="mt-2 text-base text-muted-foreground">{item.desc}</p> : null}
    </article>
  );
}

function Home() {
  return (
    <>
      {/* 1. Hero: full-screen video on phones, text beside an arched video on desktop */}
      <section className="relative flex min-h-svh items-end overflow-hidden lg:min-h-0 lg:items-center lg:pt-28 lg:pb-20">
        <div className={`${wrap} w-full lg:grid lg:grid-cols-2 lg:items-center lg:gap-16`}>
          <div className="relative z-10 pt-28 pb-24 text-background lg:py-0 lg:text-foreground">
            <p className="eyebrow mb-5 text-background lg:text-terracotta">Greek Rooftop Restobar · Coimbatore</p>
            <h1 className="text-[2.6rem] sm:text-6xl lg:text-7xl lg:text-primary">
              A slice of Mykonos, above Coimbatore
            </h1>
            <p className="mt-6 max-w-md lg:text-muted-foreground">
              Mediterranean and beyond, on the rooftop of Ginger Hotel, Avinashi Road. Open{" "}
              {site.hours}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="warm" size="pill" className="lg:hidden">
                <Link to="/reserve">Reserve a Table</Link>
              </Button>
              <Button asChild variant="lineLight" size="pill" className="lg:hidden">
                <Link to="/menu">View Menu</Link>
              </Button>
              <Button asChild variant="solid" size="pill" className="hidden lg:inline-flex">
                <Link to="/reserve">Reserve a Table</Link>
              </Button>
              <Button asChild variant="line" size="pill" className="hidden lg:inline-flex">
                <Link to="/menu">View Menu</Link>
              </Button>
            </div>
          </div>
          <div className="absolute inset-0 lg:relative lg:inset-auto lg:justify-self-center">
            <LoopVideo
              src={video.heroRooftop}
              poster={img.heroPoster.src}
              label="The Mykonos Street rooftop at dusk"
              eager
              className="h-full w-full lg:arch lg:aspect-9/16 lg:h-auto lg:max-h-[78vh] lg:w-auto lg:border lg:border-primary"
            />
            <div className="absolute inset-0 bg-linear-to-t from-night/90 via-night/35 to-night/30 lg:hidden" />
          </div>
        </div>
      </section>

      {/* 2. Story */}
      <section className={`${wrap} grid grid-cols-1 items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28`}>
        <Reveal>
          <Picture
            image={img.artRooftopSketch}
            alt="Hand-drawn sketch of the Mykonos Street rooftop with blue stairs, tiles and tables"
            className="art-blend h-auto w-full"
          />
        </Reveal>
        <Reveal>
          <SectionHeading eyebrow="Our story" title="A Mediterranean soul with a global appetite.">
            <p>
              Mykonos Street is a celebration of the flavours, textures and spirit of the
              Mediterranean, reimagined through a modern, glocal lens. From creamy hummus and smoky
              baba ganoush to charcoal grills, vibrant mezze and playful global favourites, our menu
              brings familiar ingredients together in unexpected ways.
            </p>
            <p className="mt-6 font-display text-xl tracking-wide text-primary uppercase">
              Mediterranean roots. Global influences. One street, many flavours.
            </p>
          </SectionHeading>
          <div className="mt-8 border-t border-primary/20 pt-6">
            <div className="flex flex-col items-center gap-3 text-center">
              <Picture image={img.gourmetSageLogo} alt="Gourmet Sage" className="h-auto w-20 shrink-0" />
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">{site.consultant.credit}</span>
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. The space */}
      <section className={`${wrap} py-16 lg:py-24`}>
        <Reveal>
          <SectionHeading eyebrow="The space" title="White walls, blue stairs, open sky" />
        </Reveal>
        <Reveal className={`${swipe} mt-10 lg:grid-cols-4`}>
          {SPACE.map((s) => (
            <figure key={s.photo} className={card}>
              <Picture
                image={img[s.photo]}
                alt={s.alt}
                className="arch aspect-9/16 w-full border border-primary object-cover"
              />
              <figcaption className="mt-3 text-center text-sm tracking-[0.18em] text-muted-foreground uppercase">
                {s.label}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>

      {/* 4. Made to be shared */}
      <section className={`${wrap} py-16 lg:py-24`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="From the kitchen" title="Made to be shared">
              <p>
                We believe great food is meant to be shared — around a table, over conversations,
                with something new to discover in every bite.
              </p>
            </SectionHeading>
            <LoopVideo
              src={video.kitchenFlame}
              poster={img.kitchenFlamePoster.src}
              label="Flames in the Mykonos Street kitchen"
              className="arch mx-auto mt-10 aspect-9/16 w-full max-w-xs border border-primary lg:mx-0"
            />
          </Reveal>
          <Reveal>
            <div className={`${swipe} lg:grid-cols-2`}>
              {SHARED.map((item) => (
                <DishCard key={item.name} item={item} />
              ))}
            </div>
            <Picture
              image={img.artLemonOlive}
              alt="Drawing of lemons and olive branches"
              className="art-blend mx-auto mt-12 h-auto w-64 lg:w-80"
            />
            <div className="mt-8 text-center">
              <Button asChild variant="line" size="pill">
                <Link to="/menu">See the full menu</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Desserts */}
      <section className={`${wrap} pt-10 pb-20 lg:pb-28`}>
        <Reveal>
          <SectionHeading eyebrow="To finish" title="Decadent desserts" />
        </Reveal>
        <Reveal className={`${swipe} mt-10 lg:grid-cols-3 lg:gap-y-12`}>
          {DESSERTS.map((item) => (
            <DishCard key={item.name} item={item} />
          ))}
        </Reveal>
      </section>

      {/* 6. Signature drinks: the page turns to evening */}
      <section className="night py-20 lg:py-28">
        <div className={wrap}>
          <Reveal>
            <SectionHeading eyebrow="From the bar" title="Signature drinks" />
          </Reveal>
          <Reveal className={`${swipe} mt-10 lg:grid-cols-4`}>
            {DRINKS.map((drink) => {
              const item = allDrinks.find((i) => i.name === drink.name);
              return (
                <article key={drink.name} className={card}>
                  <Picture
                    image={img[drink.photo]}
                    alt={`${drink.name} cocktail at Mykonos Street`}
                    className="arch aspect-3/4 w-full border object-cover"
                  />
                  <h3 className="mt-4 text-lg">{drink.name}</h3>
                  <p className="mt-1 text-terracotta italic">“{drink.line}”</p>
                  {item?.desc ? (
                    <p className="mt-2 text-base text-muted-foreground">{item.desc}</p>
                  ) : null}
                </article>
              );
            })}
          </Reveal>
          <div className="mt-10">
            <Button asChild variant="lineLight" size="pill">
              <Link to="/menu" search={{ tab: "bar" }}>
                See the bar menu
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 7. DJ Nights */}
      <section className="night border-t py-20 lg:py-28">
        <div className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <Reveal className="grid grid-cols-2 items-end gap-4">
            <LoopVideo
              src={video.djNightVideo}
              poster={img.djNightVideoPoster.src}
              label="DJ night on the Mykonos Street rooftop"
              className="arch aspect-9/16 border"
            />
            <Picture
              image={img.djNight}
              alt="DJ at the decks on the rooftop at night"
              className="arch aspect-9/16 w-full border object-cover"
            />
          </Reveal>
          <Reveal>
            <SectionHeading eyebrow="After dark" title="DJ Nights">
              <p className="flex items-center gap-3 text-lg text-foreground">
                <Music className="size-5 shrink-0 text-terracotta" /> {site.djNights}
              </p>
            </SectionHeading>
            <div className="mt-8">
              <Button asChild variant="warm" size="pill">
                <Link to="/reserve">Reserve a Table</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. Evening for two */}
      <section className="night border-t py-20 lg:py-28">
        <div className={`${wrap} grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          <Reveal className="lg:order-2">
            <LoopVideo
              src={video.tableSetting}
              poster={img.tableSettingPoster.src}
              label="A table set for two at Mykonos Street"
              className="arch mx-auto aspect-9/16 w-full max-w-sm border"
            />
          </Reveal>
          <Reveal>
            <SectionHeading eyebrow="Date night" title="A Greek-island evening for two">
              <p>
                A rooftop table, lamps at dusk and plates made to be shared. Tell us the occasion
                when you reserve.
              </p>
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="warm" size="pill">
                <Link to="/reserve">Reserve a Table</Link>
              </Button>
              <Button asChild variant="lineLight" size="pill">
                <Link to="/experiences">Plan an occasion</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. Visit */}
      <section id="visit" className={`${wrap} scroll-mt-20 py-20 lg:py-28`}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Visit" title="Find us on the rooftop" />
            <div className="mt-8 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-6">
              <MapPin className="mt-1 size-5 text-terracotta" />
              <address className="not-italic">
                {site.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <Clock className="mt-1 size-5 text-terracotta" />
              <p>
                Open {site.hours}
                <span className="block text-muted-foreground">DJ Nights: {site.djNights}</span>
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild variant="solid" size="pill">
                <a href={site.mapLink} target="_blank" rel="noreferrer">
                  Get directions
                </a>
              </Button>
              <Button asChild variant="line" size="pill">
                <Link to="/reserve">Reserve a Table</Link>
              </Button>
            </div>
            <Picture
              image={img.artDoorway}
              alt="Drawing of a Greek doorway with a set table and bougainvillea"
              className="art-blend mt-10 hidden h-auto w-72 lg:block"
            />
          </Reveal>
          <Reveal>
            <div className="arch w-full overflow-hidden border border-primary bg-background">
              <div className="flex aspect-2/1 flex-col items-center justify-end gap-2 px-8 pb-6 text-center lg:pb-8">
                <MapPin className="size-6 text-terracotta" aria-hidden="true" />
                <p className="font-display text-xl tracking-wide text-primary lg:text-2xl">
                  {site.name}
                </p>
                <p className="eyebrow">Find us on the rooftop</p>
              </div>
              <iframe
                title="Map showing Mykonos Street at Ginger Hotel, Avinashi Road, Coimbatore"
                src={site.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-square w-full border-0 lg:aspect-4/3"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
