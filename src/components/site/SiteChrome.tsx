import { Link, useLocation } from "@tanstack/react-router";
import { Instagram, Menu as MenuIcon, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Picture } from "@/components/site/Media";
import { img } from "@/lib/media";
import { site, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/menu", label: "Menu" },
  { to: "/experiences", label: "Experiences" },
  { to: "/gallery", label: "Gallery" },
  { to: "/", label: "Visit", hash: "visit" },
] as const;

export function SiteHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // On the home page the phone hero is a dark video, so the bar starts see-through with a white logo.
  const overVideo = pathname === "/" && !scrolled && !open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
          scrolled ? "border-b bg-background/95 backdrop-blur-sm" : "bg-transparent",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-10">
          <Link to="/" aria-label="Mykonos Street, home" className="shrink-0">
            <img
              src={img.logoBlue.src}
              width={img.logoBlue.w}
              height={img.logoBlue.h}
              alt="Mykonos Street, Greek Rooftop Restobar"
              className={cn("h-9 w-auto lg:h-10", overVideo ? "hidden lg:block" : "block")}
            />
            <img
              src={img.logoWhite.src}
              width={img.logoWhite.w}
              height={img.logoWhite.h}
              alt=""
              aria-hidden="true"
              className={cn("h-9 w-auto", overVideo ? "block lg:hidden" : "hidden")}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                {...("hash" in item ? { hash: item.hash } : {})}
                className="text-sm tracking-[0.18em] text-foreground uppercase transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild variant="solid" size="pill" className="hidden h-11 lg:inline-flex">
              <Link to="/reserve">Reserve</Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={cn(
                "flex size-11 items-center justify-center lg:hidden",
                overVideo ? "text-background" : "text-primary",
              )}
            >
              <MenuIcon className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="night fixed inset-0 z-50 flex flex-col overflow-y-auto px-5 pb-8 lg:hidden"
        >
          <div className="flex h-16 shrink-0 items-center justify-between">
            <img
              src={img.logoWhite.src}
              width={img.logoWhite.w}
              height={img.logoWhite.h}
              alt="Mykonos Street"
              className="h-9 w-auto"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex size-11 items-center justify-center"
            >
              <X className="size-6" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8 flex flex-col">
            {[{ to: "/", label: "Home" } as const, ...NAV].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                {...("hash" in item ? { hash: item.hash } : {})}
                onClick={() => setOpen(false)}
                className="border-b py-4 font-display text-3xl tracking-wider uppercase"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <Button asChild variant="warm" size="pill">
              <Link to="/reserve" onClick={() => setOpen(false)}>
                Reserve a Table
              </Link>
            </Button>
            <Button asChild variant="lineLight" size="pill">
              <a href={site.instagram} target="_blank" rel="noreferrer">
                <Instagram /> Instagram
              </a>
            </Button>
          </div>
          <p className="mt-8 text-muted-foreground">
            Open {site.hours}
            <br />
            {site.addressLines[0]}, Coimbatore
          </p>
        </div>
      ) : null}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="night">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-10 lg:py-20">
        <div className="text-center">
          <p className="font-display text-5xl tracking-widest uppercase lg:text-7xl">Yiamas.</p>
          <p className="eyebrow mt-4">To your health</p>
        </div>
        <div className="mt-14 grid gap-10 border-t pt-10 md:grid-cols-3">
          <div>
            <img
              src={img.logoWhite.src}
              width={img.logoWhite.w}
              height={img.logoWhite.h}
              alt="Mykonos Street, Greek Rooftop Restobar"
              loading="lazy"
              className="h-10 w-auto"
            />
            <p className="mt-4 text-muted-foreground">
              Mediterranean roots. Global influences. One street, many flavours.
            </p>
          </div>
          <address className="text-muted-foreground not-italic">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="mt-3 block text-foreground">Open {site.hours}</span>
          </address>
          <nav aria-label="Footer" className="flex flex-col items-start">
            {(
              [
                ["/menu", "Menu"],
                ["/experiences", "Experiences"],
                ["/gallery", "Gallery"],
                ["/reserve", "Reserve a Table"],
              ] as const
            ).map(([to, label]) => (
              <Link key={to} to={to} className="flex min-h-11 items-center hover:text-primary">
                {label}
              </Link>
            ))}
            <a
              href={site.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-2 hover:text-primary"
            >
              <Instagram className="size-4" /> @mykonosstreetcbe
            </a>
            <a href={`tel:${site.phoneTel}`} className="flex min-h-11 items-center gap-2 hover:text-primary">
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
          </nav>
        </div>
        <div className="mt-12 flex flex-col items-center gap-4 border-t pt-10 text-center">
          <p className="eyebrow text-muted-foreground">{site.consultant.credit}</p>
          <a
            href={site.consultant.instagram}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            aria-label="Gourmet Sage on Instagram"
          >
            <Picture
              image={img.gourmetSageLogo}
              alt="Gourmet Sage"
              className="h-auto w-24 invert"
            />
            <span className="flex min-h-11 items-center text-sm text-muted-foreground">{site.consultant.handle}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
