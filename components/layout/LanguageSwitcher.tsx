"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { Globe } from "@/components/icons";
import { gsap } from "@/lib/gsap";

const languages = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "tr", label: "TR", flag: "🇹🇷" },
  { code: "de", label: "DE", flag: "🇩🇪" },
] as const;

type Locale = (typeof languages)[number]["code"];

export default function LanguageSwitcher({ dark = false, up = false }: { dark?: boolean; up?: boolean }) {
  const locale = useLocale() as Locale;
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function openPanel() {
    setIsOpen(true);
    requestAnimationFrame(() => {
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: up ? 6 : -6, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: "power3.out" }
        );
      }
    });
  }

  function togglePanel() {
    if (isOpen) setIsOpen(false);
    else openPanel();
  }

  function switchLocale(locale: Locale) {
    document.cookie = `locale=${locale};path=/;max-age=31536000;samesite=lax`;
    localStorage.setItem("locale", locale);
    setIsOpen(false);
    window.location.reload();
  }

  const localeLang = languages.find((l) => l.code === locale) ?? languages[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={togglePanel}
        className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
          isOpen
            ? "bg-white/15 text-white"
            : dark
              ? "text-white/60 hover:bg-white/10 hover:text-white"
              : "text-white/60 hover:bg-white/10 hover:text-white"
        }`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Globe className="h-3.5 w-3.5" />
        <span>{localeLang.label}</span>
      </button>

      {isOpen && (
        <div
          ref={panelRef}
          className={`absolute right-0 z-50 w-40 overflow-hidden rounded-2xl p-1.5 shadow-2xl ${
            up ? "bottom-full mb-3" : "top-full mt-3"
          }`}
          style={{
            background: "rgba(12, 17, 30, 0.96)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {languages.map((lang) => {
            const isActive = locale === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => switchLocale(lang.code)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-white/50 hover:bg-white/6 hover:text-white"
                }`}
              >
                <span className="text-base leading-none">{lang.flag}</span>
                <span className="font-medium">{lang.label}</span>
                {isActive && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
