export function Divider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-4 my-10 text-primary/70">
      <span className="h-px w-16 bg-primary/30" />
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="shrink-0">
        <path
          d="M12 3c-2 4-5 6-9 6 4 0 7 2 9 6 2-4 5-6 9-6-4 0-7-2-9-6z"
          stroke="currentColor"
          strokeWidth="0.8"
          fill="none"
        />
      </svg>
      {label ? (
        <span className="font-sans text-xs uppercase tracking-widest-2 text-primary/70">
          {label}
        </span>
      ) : null}
      <span className="h-px w-16 bg-primary/30" />
    </div>
  );
}
