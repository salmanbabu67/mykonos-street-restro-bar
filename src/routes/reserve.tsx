import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Picture } from "@/components/site/Media";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { img } from "@/lib/media";
import { OCCASIONS, TIME_SLOTS, reservationWhatsappUrl } from "@/lib/reservation";
import { site } from "@/lib/site";

const TITLE = "Reserve a Table | Mykonos Street, Coimbatore";
const DESCRIPTION =
  "Request a table at Mykonos Street, the Greek rooftop restobar at Ginger Hotel, Coimbatore. Open 5 PM to 11 PM. Your request is sent on WhatsApp.";

export const Route = createFileRoute("/reserve")({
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
  component: ReservePage,
});

const field = "h-12 text-base md:text-base";

function ReservePage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState("2");
  const [occasion, setOccasion] = useState<string>(OCCASIONS[0]);
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  const [sentUrl, setSentUrl] = useState("");

  useEffect(() => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    setToday(`${String(now.getFullYear())}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const count = Number(guests);
    if (name.trim().length < 2) return setError("Please enter your name.");
    if (!/^\+?[\d\s-]{8,16}$/.test(phone.trim())) return setError("Please enter a valid phone number.");
    if (!date || (today && date < today)) return setError("Please choose a date from today onwards.");
    if (!TIME_SLOTS.includes(time)) return setError("Please choose a time between 5 PM and 11 PM.");
    if (!Number.isInteger(count) || count < 1) return setError("Please enter the number of guests.");
    setError("");
    const url = reservationWhatsappUrl({ name, phone, date, time, guests: count, occasion });
    setSentUrl(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 pt-24 pb-20 lg:grid-cols-2 lg:gap-20 lg:px-10 lg:pt-32 lg:pb-28">
      <div>
        <SectionHeading as="h1" eyebrow="Reservations" title="Reserve a table">
          <p>
            Fill in your details and we will open WhatsApp with your request ready to send. Your
            table is a request until Mykonos Street confirms it.
          </p>
          <p className="mt-4 text-foreground">Open {site.hours}.</p>
        </SectionHeading>
        <Picture
          image={img.artCheers}
          alt="Drawing of two hands clinking cocktail glasses"
          className="art-blend mt-10 hidden h-auto w-72 lg:block"
        />
      </div>

      <form onSubmit={submit} noValidate className="self-start rounded-t-[3.5rem] border border-primary px-6 pt-14 pb-8 sm:px-10 sm:pt-16">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label className="mb-2 block" htmlFor="r-name">Name</Label>
            <Input id="r-name" className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={80} />
          </div>
          <div className="sm:col-span-2">
            <Label className="mb-2 block" htmlFor="r-phone">Phone</Label>
            <Input id="r-phone" type="tel" className={field} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" maxLength={16} />
          </div>
          <div className="min-w-0">
            <Label className="mb-2 block" htmlFor="r-date">Date</Label>
            <Input id="r-date" type="date" min={today} className={field} value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <Label className="mb-2 block" htmlFor="r-time">Time</Label>
            <Select value={time} onValueChange={setTime}>
              <SelectTrigger id="r-time" className={`${field} w-full`}>
                <SelectValue placeholder="5 PM to 11 PM" />
              </SelectTrigger>
              <SelectContent>
                {TIME_SLOTS.map((slot) => (
                  <SelectItem key={slot} value={slot} className="min-h-11 text-base">
                    {slot}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="mb-2 block" htmlFor="r-guests">Guests</Label>
            <Input id="r-guests" type="number" inputMode="numeric" min={1} className={field} value={guests} onChange={(e) => setGuests(e.target.value)} />
          </div>
          <div>
            <Label className="mb-2 block" htmlFor="r-occasion">Occasion</Label>
            <Select value={occasion} onValueChange={setOccasion}>
              <SelectTrigger id="r-occasion" className={`${field} w-full`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {OCCASIONS.map((o) => (
                  <SelectItem key={o} value={o} className="min-h-11 text-base">
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-5 text-destructive">
            {error}
          </p>
        ) : null}

        <Button type="submit" variant="solid" size="pill" className="mt-7 w-full">
          <MessageCircle /> Send request on WhatsApp
        </Button>

        {sentUrl ? (
          <div role="status" className="mt-6 border-l-2 border-terracotta pl-4 text-base">
            <p>
              WhatsApp should have opened with your details. Send the message to complete your
              request. It is a request until we confirm it.
            </p>
            <a href={sentUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center text-primary underline underline-offset-4">
              Open WhatsApp again
            </a>
          </div>
        ) : (
          <p className="mt-5 text-base text-muted-foreground">
            This sends a request, not a confirmed booking.
          </p>
        )}
      </form>
    </div>
  );
}
