"use client";

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/Button";
import MobileNav from "@/components/MobileNav";
import { COMPANY_NAME, PHONE, PHONE_HREF } from "@/lib/constants";
import { mainNavLinks } from "@/lib/navigation";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-white/[0.98] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-xl font-semibold leading-none tracking-tight text-stone-900 sm:text-[1.35rem]"
        >
          {COMPANY_NAME}
        </Link>

        <nav
          className="hidden items-center gap-8 xl:flex"
          aria-label="Main navigation"
        >
          {mainNavLinks.map((link) =>
            link.children ? (
              <div key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="inline-flex items-center gap-1 text-[0.9375rem] font-medium tracking-wide text-stone-600 transition-colors hover:text-stone-900"
                >
                  {link.label}
                  <svg
                    className="h-4 w-4 text-stone-400 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="w-72 rounded-xl border border-stone-200 bg-white p-2 shadow-lg shadow-stone-900/10">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-900"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                    <li className="mt-1 border-t border-stone-100 pt-1">
                      <Link
                        href={link.href}
                        className="block rounded-lg px-3 py-2 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-50"
                      >
                        All services →
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className="text-[0.9375rem] font-medium tracking-wide text-stone-600 transition-colors hover:text-stone-900"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <Button
          href={PHONE_HREF}
          variant="primary"
          size="sm"
          fullWidthMobile={false}
          className="whitespace-nowrap"
        >
          {/* Phones: just "Call" so the button never wraps; the number shows from tablet up. */}
          <span className="sm:hidden">Call</span>
          <span className="hidden sm:inline">Call {PHONE}</span>
        </Button>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-stone-200 p-2 text-stone-700 xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      <MobileNav
        links={mainNavLinks}
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  );
}
