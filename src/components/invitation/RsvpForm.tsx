import { useState } from "react";

export function RsvpForm() {
  const [submitted, setSubmitted] = useState(false);
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (submitted) {
    return (
      <div className="text-center py-12">
        <p className="font-display italic text-3xl text-primary">
          Thank you.
        </p>
        <p className="mt-3 text-muted-foreground">
          Your response has been received with love.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
          const apiUrl =
            window.location.hostname === "localhost"
              ? "http://localhost:3001/api/rsvp"
              : "/api/rsvp";
          const res = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, attending, note }),
          });
          if (!res.ok) throw new Error("Failed to submit");
          setSubmitted(true);
        } catch (err) {
          setError("Failed to submit RSVP. Please try again.");
        } finally {
          setLoading(false);
        }
      }}
      className="space-y-6 max-w-xl mx-auto"
    >
      <div>
        <label className="block text-xs uppercase tracking-widest-2 text-muted-foreground mb-2">
          Full Name
        </label>
        <input
          required
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full bg-transparent border-b border-border/80 focus:border-primary outline-none py-2 font-display text-xl text-foreground transition-colors"
        />
      </div>

      {/* <div>
        <label className="block text-xs uppercase tracking-widest-2 text-muted-foreground mb-2">
          Email
        </label>
        <input
          required
          type="email"
          className="w-full bg-transparent border-b border-border/80 focus:border-primary outline-none py-2 font-display text-xl text-foreground transition-colors"
        />
      </div> */}

      <div>
        <p className="text-xs uppercase tracking-widest-2 text-muted-foreground mb-3">
          Will you attend?
        </p>
        <div className="flex gap-3">
          {(["yes", "no"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setAttending(v)}
              className={`flex-1 py-3 border text-sm uppercase tracking-widest-2 transition-all ${
                attending === v
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border text-foreground/70 hover:border-primary/60"
              }`}
            >
              {v === "yes" ? "Joyfully accept" : "Regretfully decline"}
            </button>
          ))}
        </div>
      </div>

      {/* <div>
        <label className="block text-xs uppercase tracking-widest-2 text-muted-foreground mb-2">
          Number of Guests
        </label>
        <input
          type="number"
          min={1}
          max={4}
          defaultValue={1}
          className="w-full bg-transparent border-b border-border/80 focus:border-primary outline-none py-2 font-display text-xl text-foreground transition-colors"
        />
      </div> */}

      <div>
        <label className="block text-xs uppercase tracking-widest-2 text-muted-foreground mb-2">
          A note for the couple
        </label>
        <textarea
          rows={3}
          value={note}
          onChange={e => setNote(e.target.value)}
          className="w-full bg-transparent border-b border-border/80 focus:border-primary outline-none py-2 font-sans text-base text-foreground resize-none transition-colors"
        />
      </div>

      {error && <div className="text-red-500 text-sm text-center">{error}</div>}
      <button
        type="submit"
        disabled={!attending || !name || loading}
        className="w-full py-4 bg-primary text-primary-foreground uppercase tracking-widest-2 text-xs hover:bg-primary/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? "Sending..." : "Send Response"}
      </button>
    </form>
  );
}
