import { Link } from "@tanstack/react-router";

import { ThemeToggle } from "@/components/layout";

/**
 * Layout header.
 */
const Header = () => (
  <header className="sticky top-0 z-50 flex w-full items-center justify-between border-border border-b bg-background/30 p-4 backdrop-blur-lg">
    <Link to="/" className="flex items-center gap-2">
      {/* Synced catalog mark (`bun brand:sync`), decorative beside the name */}
      <img src="/brand/mark.svg" width={30} height={30} alt="" aria-hidden />

      <h1 className="font-bold text-xl">Garden</h1>
    </Link>

    <ThemeToggle />
  </header>
);

export default Header;
