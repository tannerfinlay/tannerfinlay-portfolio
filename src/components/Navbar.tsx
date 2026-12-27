import Link from "next/link";

const NAV_LINKS = [
  { href: "/about", label: "about" },
  { href: "/work", label: "work" },
];

const linkClassName =
  "transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1";

export function Navbar() {
  return (
    <header className="mb-16 tracking-tight">
      <nav className="flex flex-row flex-wrap justify-between items-start">
        <Link
          href="/"
          prefetch={false}
          className="text-2xl font-semibold tracking-tighter transition-all hover:text-neutral-800 dark:hover:text-neutral-200"
        >
          tanner finlay
        </Link>
        <div className="flex flex-row">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              prefetch={false}
              className={linkClassName}
            >
              {label}
            </Link>
          ))}
          {/* Plain anchor: this is a PDF from the resume route, not a page */}
          <a href="/api" className={linkClassName}>
            resume
          </a>
        </div>
      </nav>
    </header>
  );
}
