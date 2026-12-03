import React from "react";
import Link from "next/link";
import { FlowridgeLogo } from "@/components/ui/FlowridgeLogo";

export function Footer() {
  return (
    <footer className="bg-[#142238] text-white no-print">
      <div className="container-flowridge py-10 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-3">
            <FlowridgeLogo variant="white" showSubtext />
            <p className="text-[15px] text-[#EAF2F9] leading-relaxed max-w-sm">
              Expert solutions. Everyday peace of mind. Thoughtful residential and commercial
              plumbing care with transparent cost estimation.
            </p>
            <p className="text-xs text-[#EAF2F9]/80 leading-relaxed max-w-sm">
              An independent home services website concept by FortPixel.
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF9A7A]">
              Plumbing Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF2F9]/85">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  All Plumbing Services
                </Link>
              </li>
              <li>
                <Link href="/residential" className="hover:text-white transition-colors">
                  Residential Services
                </Link>
              </li>
              <li>
                <Link href="/commercial" className="hover:text-white transition-colors">
                  Commercial Services
                </Link>
              </li>
              <li>
                <Link href="/maintenance" className="hover:text-white transition-colors">
                  Preventive Maintenance
                </Link>
              </li>
              <li>
                <Link href="/urgent-repairs" className="hover:text-white transition-colors">
                  Urgent Repair Information
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools & Planning Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF9A7A]">
              Tools &amp; Team
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF2F9]/85">
              <li>
                <Link href="/cost-estimator" className="hover:text-white transition-colors">
                  Cost Estimator
                </Link>
              </li>
              <li>
                <Link href="/request-service" className="hover:text-white transition-colors">
                  Request Service
                </Link>
              </li>
              <li>
                <Link href="/our-team" className="hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-white transition-colors">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-white transition-colors">
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#FF9A7A]">
              Information
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EAF2F9]/85">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About FLOWRIDGE
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Use
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#EAF2F9]/75">
          <p>FLOWRIDGE — Plumbing &amp; Home Services. Portfolio Concept Project.</p>
          <p>
            Designed &amp; Developed by{" "}
            <a
              href="https://fortpixel.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold underline underline-offset-4 hover:text-[#FF9A7A]"
            >
              FortPixel
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
