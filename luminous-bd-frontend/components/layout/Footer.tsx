import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

import {
  FaFacebook,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Vehicles",
    links: [
      { label: "City Passenger Rickshaw", href: "/vehicles/city-passenger-rickshaw" },
      { label: "Deluxe Passenger Rickshaw", href: "/vehicles/deluxe-passenger-rickshaw" },
      { label: "Cargo Rickshaw", href: "/vehicles/cargo-rickshaw" },
      { label: "Highway Rickshaw", href: "/vehicles/highway-rickshaw" },
    ],
  },
  {
    title: "Parts & Components",
    links: [
      { label: "Motors", href: "/parts" },
      { label: "Controllers", href: "/parts" },
      { label: "Batteries", href: "/parts" },
      { label: "Battery Components", href: "/parts" },
      { label: "Other Parts", href: "/parts" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Why Us", href: "/about" },
      { label: "Technology", href: "/technology" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Brochure", href: "/resources" },
      { label: "Blog", href: "/blog" },
      { label: "FAQs", href: "/faqs" },
      { label: "News & Events", href: "/news" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-7">
          {/* Brand block, wider than the link columns */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
              Luminous BD Ltd is committed to providing innovative and sustainable
              electric mobility solutions for a better tomorrow.
            </p>
            <div className="mt-4 flex gap-3">
              <SocialIcon><FaFacebook className="h-4 w-4" /></SocialIcon>
              <SocialIcon><FaLinkedin className="h-4 w-4" /></SocialIcon>
              <SocialIcon><FaInstagram className="h-4 w-4" /></SocialIcon>
              <SocialIcon><FaYoutube className="h-4 w-4" /></SocialIcon>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-sm font-semibold text-text-primary">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-brand"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="mb-4 text-sm font-semibold text-text-primary">Contact Us</h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                info@luminousbd.com
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                +880 123 456 7890
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                House-12, Road-05, Sector-03, Uttara, Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-sm text-text-muted sm:flex-row">
          <p>© 2026 Luminous BD Ltd. All Rights Reserved (Alamin).</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-text-secondary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-text-secondary">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-text-secondary transition-colors hover:border-brand hover:text-brand"
    >
      {children}
    </a>
  );
}