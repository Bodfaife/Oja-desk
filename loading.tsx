export default function Loading() {
  return <div className="grid gap-3 p-8" role="status" aria-label="Loading">{[40, 90, 70].map((w) => <div key={w} className="h-6 animate-pulse rounded bg-subtle" style={{ width: w + "%" }} />)}</div>;
}
