"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <main className="grid min-h-dvh place-items-center p-6 text-center"><div><h1>This page didn't load</h1><p className="mt-2 text-sm text-muted">Try again. If it keeps happening, check your connection.</p><button onClick={reset} className="btn btn-primary mt-5">Try again</button></div></main>;
}
