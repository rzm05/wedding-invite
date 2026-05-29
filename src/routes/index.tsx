import { createFileRoute } from "@tanstack/react-router";
import botanical from "@/assets/botanical-hero.jpg";
import couple from "@/assets/couple-story.jpg";
import bvenue from "@/assets/bvenue.jpg";
import rvenue from "@/assets/rvenue.jpg";
import { Divider } from "@/components/invitation/Divider";
import { Countdown } from "@/components/invitation/Countdown";
import { RsvpForm } from "@/components/invitation/RsvpForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nader & Jana · August 2, 2026" },
      {
        name: "description",
        content:
          "Join Nader & Jana as they celebrate their wedding on August 2, 2026 at Rashaya's Venue.",
      },
      { property: "og:title", content: "Nader & Jana · Wedding Invitation" },
      {
        property: "og:description",
        content: "August 2, 2026 · Baissour, Eastern Hall ",
      },
    ],
  }),
  component: Invitation,
});

const WEDDING_DATE = new Date("2026-08-02T16:00:00");

function Invitation() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
        <img
          src={botanical}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />

        <div className="relative z-10 animate-fade-up">
          <p className="text-xs uppercase tracking-widest-2 text-primary/80 mb-8">
            Together with their families
          </p>

          <h1 className="font-display text-7xl sm:text-8xl md:text-[9rem] leading-none text-primary">
            Nader
          </h1>
          <div className="my-4 flex items-center justify-center gap-6">
            <span className="h-px w-20 bg-primary/40" />
            <span className="font-display italic text-3xl sm:text-4xl text-accent">
              &amp;
            </span>
            <span className="h-px w-20 bg-primary/40" />
          </div>
          <h1 className="font-display text-7xl sm:text-8xl md:text-[9rem] leading-none text-primary">
            Jana
          </h1>

          <p className="mt-12 font-display italic text-2xl sm:text-3xl text-foreground/80">
            invite you to celebrate their wedding
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm uppercase tracking-widest-2 text-foreground/70">
            <span>Sunday</span>
            <span className="hidden sm:inline text-primary/40">·</span>
            <span className="font-display normal-case text-2xl tracking-normal text-primary">
              August 2, 2026
            </span>
            <span className="hidden sm:inline text-primary/40">·</span>
            <span>Lebanon</span>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary/60 animate-fade-in">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-widest-2">Scroll</span>
            <span className="h-10 w-px bg-primary/40" />
          </div>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section className="px-6 py-24 bg-secondary/40">
        <div className="max-w-3xl mx-auto text-center">
          <Divider label="Counting the days" />
          <Countdown target={WEDDING_DATE} />
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative">
            <img
              src={couple}
              alt="Nader and Jana walking through an olive grove"
              loading="lazy"
              width={1280}
              height={1600}
              className="w-full h-auto object-cover shadow-[0_30px_60px_-30px_rgba(60,80,60,0.35)]"
            />
            <div className="absolute -inset-3 border border-primary/20 -z-10" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest-2 text-accent mb-4">
              Our Story
            </p>
            <h2 className="font-display text-5xl sm:text-6xl text-primary leading-tight">
              Two summers, <br />
              <span className="italic text-accent">one forever.</span>
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-foreground/75 max-w-md">
              <p>
              Our parents first crossed paths at Amir Al Sayed’s, and from that sacred beginning, our story was written by God’s will. What is meant to be is always destined to find its way, and from that moment on, our hearts were guided toward one another.              </p>
              <p>
              With gratitude for the holiness and blessing of the place where it all began, we pray that our story continues to flourish with love, faith, and endless joy for the years to come.
              </p>
              <p className="font-display italic text-2xl text-primary">
                We would be honoured to have you with us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCHEDULE */}
      <section className="px-6 py-28 bg-secondary/40">
        <div className="max-w-4xl mx-auto text-center">
          <Divider label="The Day" />
          <h2 className="font-display text-5xl sm:text-6xl text-primary mb-16">
            Order of the day
          </h2>

          <div className="space-y-10 text-left">
            {[
              {
                time: "10:00 AM",
                title: "Arrival",
                desc: "Gathering of groom's Family before departure",
              },
              {
                time: "12:00 PM",
                title: "Ceremony",
                desc: "Arrival to Rashaya and meeting the bride",
              },
              {
                time: "1:30 PM",
                title: "Departure",
                desc: "Wedding Tour from Rashaya to Baissour",
              },
              {
                time: "4:00 PM",
                title: "Dinner",
                desc: "A short dinner before the Tahani",
              },
              {
                time: "6:00 PM",
                title: "Tahani",
                desc: "Tahani timings and a photosession afterwards.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="grid grid-cols-[110px_1fr] sm:grid-cols-[160px_1fr] gap-6 sm:gap-10 pb-8 border-b border-border/60 last:border-0"
              >
                <div className="font-display text-3xl sm:text-4xl text-primary tabular-nums">
                  {item.time}
                </div>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-2"
                      dangerouslySetInnerHTML={{ __html: item.title }} />
                  <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VENUE */}
      <section className="px-6 py-28">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <Divider label="Groom's Place" />
            <h2 className="font-display text-5xl sm:text-6xl text-primary mb-4">
              Baissour Venue 
            </h2>
            {/* <p className="font-display italic text-xl text-foreground/70 mb-12">
              Strada di Montalcino, 53024 — Tuscany, Italy
            </p> */}
          </div>
  
          <div className="relative">
            <img
              src={bvenue}
              alt="Baissour Venue"
              loading="lazy"
              className="w-full max-h-[400px] sm:max-h-[600px] object-cover rounded-xl shadow-lg border border-primary/10"
              style={{ aspectRatio: '16/9', objectFit: 'cover' }}
            />
          </div>

          {/* <div className="mt-12 grid sm:grid-cols-3 gap-8 text-center">
            {[
              {
                t: "Stay",
                d: "Rooms held at Hotel Il Borgo and Locanda della Vigna under 'Emma & James'.",
              },
              {
                t: "Travel",
                d: "Nearest airports: Florence (FLR, 1h) and Rome (FCO, 2h30). Shuttles from Siena.",
              },
              {
                t: "Weather",
                d: "Mid-June: warm days near 28°C, cool evenings. A light wrap is wise.",
              },
            ].map((b) => (
              <div key={b.t}>
                <h3 className="font-display italic text-2xl text-accent mb-2">
                  {b.t}
                </h3>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  {b.d}
                </p>
              </div>
            ))}
          </div> */}
        </div>


         <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <Divider label="Bride's Place" />
            <h2 className="font-display text-5xl sm:text-6xl text-primary mb-4">
              Rashaya Venue
            </h2>
            {/* <p className="font-display italic text-xl text-foreground/70 mb-12">
              Strada di Montalcino, 53024 — Tuscany, Italy
            </p> */}
          </div>
  
          <div className="relative">
            <img
              src={rvenue}
              alt="Rashaya Venue"
              loading="lazy"
              className="w-full max-h-[400px] sm:max-h-[600px] object-cover rounded-xl shadow-lg border border-primary/10"
              style={{ aspectRatio: '16/9', objectFit: 'cover' }}
            />
          </div>

          {/* <div className="mt-12 grid sm:grid-cols-3 gap-8 text-center">
            {[
              {
                t: "Stay",
                d: "Rooms held at Hotel Il Borgo and Locanda della Vigna under 'Emma & James'.",
              },
              {
                t: "Travel",
                d: "Nearest airports: Florence (FLR, 1h) and Rome (FCO, 2h30). Shuttles from Siena.",
              },
              {
                t: "Weather",
                d: "Mid-June: warm days near 28°C, cool evenings. A light wrap is wise.",
              },
            ].map((b) => (
              <div key={b.t}>
                <h3 className="font-display italic text-2xl text-accent mb-2">
                  {b.t}
                </h3>
                <p className="text-foreground/70 leading-relaxed text-sm">
                  {b.d}
                </p>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* RSVP */}
      <section className="px-6 py-28 bg-secondary/40">
        <div className="max-w-2xl mx-auto text-center">
          <Divider label="Kindly Respond" />
          <h2 className="font-display text-5xl sm:text-6xl text-primary mb-4">
            Will you join us?
          </h2>
          <p className="text-foreground/70 mb-12">
            Please respond by <span className="italic font-display text-primary">July 29, 2026</span>
          </p>
          <RsvpForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-16 text-center border-t border-border/50">
        <p className="font-display italic text-3xl text-primary">
          Nader <span className="text-accent">&amp;</span> Jana
        </p>
        <p className="mt-2 text-xs uppercase tracking-widest-2 text-muted-foreground">
          02 · 08 · 2026 — Lebanon
        </p>
      </footer>
    </main>
  );
}
