import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-32">
      <h1 className="display text-6xl">Page not found</h1>
      <p className="mt-4 text-muted">That page isn’t here. The menu is.</p>
      <Link href="/menu" className="btn btn-primary mt-6">Explore the menu</Link>
    </div>
  );
}
