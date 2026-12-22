"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaArrowUpRightFromSquare, FaBars, FaXmark } from "react-icons/fa6";
import { profile } from "./portfolioData";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Education", href: "/education" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isRouteActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E4E0D8] bg-[#FAF8F5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[76rem] items-center justify-between px-5 py-3.5 md:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-[#161615]"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-[#161615] bg-[#161615] font-mono text-xs font-semibold text-[#FAF8F5] transition group-hover:bg-[#C2410C] group-hover:border-[#C2410C]">
            MM
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-[#161615]">
              Muqaddas Malik
            </span>
            <span className="block text-[11px] text-[#787772]">
              Full Stack &amp; Android Engineer
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  active
                    ? "bg-[#EFECE6] font-semibold text-[#161615]"
                    : "font-medium text-[#52524E] hover:bg-[#F2EFE9] hover:text-[#161615]"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 inline-flex items-center gap-1.5 rounded-md border border-[#D8D3C8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#161615] transition hover:border-[#161615]"
          >
            Resume
            <FaArrowUpRightFromSquare className="text-[10px] text-[#787772]" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-md border border-[#E4E0D8] bg-white text-[#161615] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E4E0D8] bg-[#FAF8F5] px-5 py-3 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3.5 py-2.5 text-sm transition ${
                    active
                      ? "bg-[#161615] font-semibold text-[#FAF8F5]"
                      : "font-medium text-[#52524E] hover:bg-[#EFECE6] hover:text-[#161615]"
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </Link>
              );
            })}
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md border border-[#D8D3C8] bg-white px-4 py-2.5 text-sm font-semibold text-[#161615]"
              onClick={() => setOpen(false)}
            >
              Download Resume
              <FaArrowUpRightFromSquare className="text-xs text-[#787772]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
