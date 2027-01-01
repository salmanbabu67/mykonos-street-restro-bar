import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";

import { Picture } from "@/components/site/Media";
import { Reveal } from "@/components/site/Reveal";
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
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { ENQUIRY_OCCASIONS, enquirySchema } from "@/lib/enquiry-schema";
import { img, type ImgKey } from "@/lib/media";

const TITLE = "Experiences | Date Nights, Birthdays and Celebrations at Mykonos Street";
const DESCRIPTION =
  "Plan a date night, birthday, celebration or group table at Mykonos Street, the Greek rooftop restobar in Coimbatore. Send us an enquiry.";

export const Route = createFileRoute("/experiences")({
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
  component: ExperiencesPage,
});

const KINDS: { title: string; text: string; photo: ImgKey; alt: string }[] = [
  { title: "Date nights", text: "A rooftop table for two as the lamps come on.", photo: "lampsDusk", alt: "Lanterns glowing along the rooftop at dusk" },
  { title: "Birthdays", text: "Bring your people; we will set the table.", photo: "pergolaSeating", alt: "Tables under the white pergola" },
  { title: "Celebrations", text: "Anniversaries, milestones and evenings worth dressing up for.", photo: "nightSeating", alt: "Rooftop seating at night with city lights" },
  { title: "Group tables", text: "Plates made to be shared, for the whole group.", photo: "rooftopDay", alt: "Rows of tables on the rooftop" },
];

const field = "h-12 text-base md:text-base";

function ExperiencesPage() {
  const send = useServerFn(submitEnquiry);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    occasion: ENQUIRY_OCCASIONS[0] as string,
    preferredDate: "",
    guests: "",
    message: "",
    trap: "",
  });
  const [error, setError] = useState("");
  const mutation = useMutation({ mutationFn: send });
  const set = (key: keyof typeof form) => (value: string) => setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setError("");
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          if (!res.ok) setError("We could not save your enquiry. Please try again or message us on WhatsApp.");
        },
        onError: () => setError("We could not save your enquiry. Please try again or message us on WhatsApp."),
      },
    );
  };

  const done = mutation.isSuccess && mutation.data.ok;

  return (
    <div className="mx-auto max-w-7xl px-5 pt-24 pb-20 lg:px-10 lg:pt-32 lg:pb-28">
      <SectionHeading as="h1" eyebrow="Experiences" title="Evenings worth planning">
        <p>Date nights, birthdays, celebrations and group tables on the rooftop.</p>
      </SectionHeading>

      <Reveal className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible lg:px-0">
        {KINDS.map((k) => (
          <article key={k.title} className="w-[70%] shrink-0 snap-center sm:w-[42%] lg:w-auto">
            <Picture image={img[k.photo]} alt={k.alt} className="arch aspect-9/16 w-full border border-primary object-cover" />
            <h2 className="mt-4 text-xl text-primary">{k.title}</h2>
            <p className="mt-1 text-base text-muted-foreground">{k.text}</p>
          </article>
        ))}
      </Reveal>

      <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Enquire" title="Tell us what you are planning">
            <p>
              Share the occasion, the date and how many of you there are. For a regular table, use{" "}
              <Link to="/reserve" className="text-primary underline underline-offset-4">
                Reserve a Table
              </Link>
              .
            </p>
          </SectionHeading>
          <Picture image={img.artCheers} alt="Drawing of two hands clinking cocktail glasses" className="art-blend mt-8 h-auto w-56 lg:w-72" />
        </div>

        {done ? (
          <div role="status" className="self-start border border-primary p-8">
            <h2 className="text-2xl text-primary">Thank you</h2>
            <p className="mt-3">We have received your enquiry. It is an enquiry, not a confirmed booking.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label className="mb-2 block" htmlFor="e-name">Name</Label>
              <Input id="e-name" className={field} value={form.name} onChange={(e) => set("name")(e.target.value)} autoComplete="name" maxLength={80} />
            </div>
            <div>
              <Label className="mb-2 block" htmlFor="e-phone">Phone</Label>
              <Input id="e-phone" type="tel" className={field} value={form.phone} onChange={(e) => set("phone")(e.target.value)} autoComplete="tel" maxLength={16} />
            </div>
            <div>
              <Label className="mb-2 block" htmlFor="e-email">Email (optional)</Label>
              <Input id="e-email" type="email" className={field} value={form.email} onChange={(e) => set("email")(e.target.value)} autoComplete="email" maxLength={120} />
            </div>
            <div className="sm:col-span-2">
              <Label className="mb-2 block" htmlFor="e-occasion">Occasion</Label>
              <Select value={form.occasion} onValueChange={set("occasion")}>
                <SelectTrigger id="e-occasion" className={`${field} w-full`}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ENQUIRY_OCCASIONS.map((o) => (
                    <SelectItem key={o} value={o} className="min-h-11 text-base">
                      {o}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="min-w-0">
              <Label className="mb-2 block" htmlFor="e-date">Preferred date (optional)</Label>
              <Input id="e-date" type="date" className={field} value={form.preferredDate} onChange={(e) => set("preferredDate")(e.target.value)} />
            </div>
            <div>
              <Label className="mb-2 block" htmlFor="e-guests">Guests (optional)</Label>
              <Input id="e-guests" inputMode="numeric" className={field} value={form.guests} onChange={(e) => set("guests")(e.target.value)} maxLength={3} />
            </div>
            <div className="sm:col-span-2">
              <Label className="mb-2 block" htmlFor="e-message">Anything else? (optional)</Label>
              <Textarea id="e-message" rows={4} className="text-base md:text-base" value={form.message} onChange={(e) => set("message")(e.target.value)} maxLength={1000} />
            </div>
            {/* Hidden from people; bots fill it. */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="e-website">Website</label>
              <input id="e-website" name="website" tabIndex={-1} autoComplete="off" value={form.trap} onChange={(e) => set("trap")(e.target.value)} />
            </div>
            {error ? (
              <p role="alert" className="text-destructive sm:col-span-2">
                {error}
              </p>
            ) : null}
            <Button type="submit" variant="solid" size="pill" disabled={mutation.isPending} className="sm:col-span-2">
              {mutation.isPending ? "Sending…" : "Send enquiry"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
