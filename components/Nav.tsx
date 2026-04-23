"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como Funciona" },
  { href: "#depoimentos", label: "Depoimentos" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 backdrop-blur-md bg-white/95">
      <div className="flex h-[72px] items-center justify-between px-[5%]">
        {/* Logo */}
        <span className="text-2xl font-black tracking-tight text-[#1a6fc4]">
          Limpa<span className="text-[#29c4a9]">Max</span>
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-[#334155] font-medium hover:text-[#1a6fc4] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#contato"
              className="rounded-md bg-[#1a6fc4] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1458a0] transition-colors"
            >
              Solicitar Orçamento
            </Link>
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          className="flex md:hidden flex-col gap-[5px] p-2"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menu"
        >
          <span
            className={`block h-0.5 w-6 bg-[#334155] transition-all duration-300 ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#334155] transition-all duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-[#334155] transition-all duration-300 ${
              open ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 border-t border-slate-100 bg-white px-[5%] py-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-[#334155] font-medium hover:text-[#1a6fc4] transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="#contato"
            className="rounded-md bg-[#1a6fc4] px-5 py-3 text-center font-semibold text-white hover:bg-[#1458a0] transition-colors"
            onClick={() => setOpen(false)}
          >
            Solicitar Orçamento
          </Link>
        </div>
      )}
    </nav>
  );
}
