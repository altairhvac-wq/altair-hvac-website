"use client";

import Link from "next/link";
import Button from "@/components/Button";
import { PHONE, PHONE_HREF } from "@/lib/constants";

export type NavLink = {
  href: string;
  label: string;
  /** Sub-pages shown under this link (desktop menu, indented on mobile). */
  children?: NavLink[];
};

type MobileNavProps = {
  links: NavLink[];
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileNav({ links, isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <nav
      id="mobile-menu"
      className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 xl:hidden"
      aria-label="Mobile navigation"
    >
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block py-1 text-base font-medium text-stone-700 hover:text-stone-900"
              onClick={onClose}
            >
              {link.label}
            </Link>
            {link.children ? (
              <ul className="mt-1 grid gap-x-4 border-l border-stone-200 pl-4 sm:grid-cols-2">
                {link.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      href={child.href}
                      className="block py-1.5 text-sm text-stone-600 hover:text-stone-900"
                      onClick={onClose}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
        <li className="mt-2">
          <Button href={PHONE_HREF} variant="primary" size="nav" className="w-full">
            Call {PHONE}
          </Button>
        </li>
      </ul>
    </nav>
  );
}
