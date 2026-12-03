"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { FlowridgeLogo } from "@/components/ui/FlowridgeLogo";
import { SERVICES } from "@/data/services";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="relative w-full bg-white border-b border-slate-200/80 z-50 no-print">
      <div className="container-flowridge px-3 sm:px-4 md:px-6 lg:px-10">
        <div className="flex items-center justify-between gap-2 sm:gap-3 h-16 md:h-[72px]">
          {/* Left: FLOWRIDGE Wordmark */}
          <Link
            href="/"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#104D91] rounded-lg"
            aria-label="FLOWRIDGE Home"
          >
            <FlowridgeLogo variant="dark" showSubtext />
          </Link>

          {/* Centre: Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className={`inline-flex items-center gap-1 text-[15px] font-medium py-2 transition-colors ${
                        isActive
                          ? "text-[#104D91] font-semibold"
                          : "text-[#172332] hover:text-[#104D91]"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className="w-4 h-4 opacity-70" />
                    </Link>

                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-1 w-72 z-50">
                        <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-3">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5C6672] px-3 py-1.5">
                            Plumbing Services
                          </div>
                          <div className="space-y-0.5">
                            {SERVICES.slice(0, 6).map((srv) => (
                              <Link
                                key={srv.id}
                                href={`/services/${srv.slug}`}
                                onClick={() => setServicesOpen(false)}
                                className="block px-3 py-2 rounded-xl text-sm text-[#172332] hover:bg-[#EAF2F9] hover:text-[#104D91] transition-colors"
                              >
                                {srv.name}
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 pt-2 border-t border-slate-100">
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-[#104D91] hover:bg-[#EAF2F9]"
                            >
                              <span>View all 10 services</span>
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[15px] font-medium py-2 transition-colors ${
                    isActive
                      ? "text-[#104D91] font-semibold"
                      : "text-[#172332] hover:text-[#104D91]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Request Service CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/cost-estimator"
              className="hidden md:inline-flex items-center text-sm font-semibold text-[#142238] hover:text-[#104D91] px-3 py-2 transition-colors"
            >
              Cost Estimator
            </Link>
            <Link
              href="/request-service"
              className="inline-flex items-center justify-center bg-[#142238] hover:bg-[#104D91] text-white text-[11px] sm:text-xs md:text-sm font-semibold h-10 md:h-auto px-3 sm:px-3.5 md:px-5 md:py-2.5 rounded-full whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F47750]"
            >
              <span className="hidden min-[360px]:inline">Request Service</span>
              <span className="min-[360px]:hidden">Request</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-1 rounded-lg text-[#142238] hover:bg-[#F5F6F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#104D91]"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="container-flowridge py-4 space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-xl text-base font-medium ${
                    isActive
                      ? "bg-[#EAF2F9] text-[#104D91] font-semibold"
                      : "text-[#172332] hover:bg-[#F5F6F8]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
              <Link
                href="/cost-estimator"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-2.5 rounded-full border border-slate-300 text-sm font-semibold text-[#142238]"
              >
                Cost Estimator
              </Link>
              <Link
                href="/request-service"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center px-4 py-2.5 rounded-full bg-[#F47750] text-sm font-semibold text-[#142238]"
              >
                Request Service
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
