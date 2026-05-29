import { useEffect, useState } from "react";

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  const d = Math.floor(ms / 86400000);
  const h = Math.floor((ms % 86400000) / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  return { d, h, m, s };
}

export function Countdown({ target }: { target: Date }) {
  const [t, setT] = useState(() => diff(target));
  useEffect(() => {
    const id = setInterval(() => setT(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const items = [
    { v: t.d, l: "Days" },
    { v: t.h, l: "Hours" },
    { v: t.m, l: "Minutes" },
    { v: t.s, l: "Seconds" },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto">
      {items.map((i) => (
        <div
          key={i.l}
          className="flex flex-col items-center px-2 py-5 sm:py-6 bg-card/60 border border-border/60 rounded-sm backdrop-blur-sm"
        >
          <span className="font-display text-4xl sm:text-5xl text-primary tabular-nums">
            {String(i.v).padStart(2, "0")}
          </span>
          <span className="mt-1 text-[10px] sm:text-xs uppercase tracking-widest-2 text-muted-foreground">
            {i.l}
          </span>
        </div>
      ))}
    </div>
  );
}
