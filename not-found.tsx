import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-dvh place-items-center p-6 text-center"><div><h1>Page not found</h1><p className="mt-2 text-sm text-muted">The link may be old or mistyped.</p><Link href="/" className="btn btn-primary mt-5">Go to homepage</Link></div></main>;
}
