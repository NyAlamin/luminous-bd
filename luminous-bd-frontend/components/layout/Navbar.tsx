"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Globe, Menu, X, ArrowRight, LogOut, User, LayoutDashboard } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/contexts/auth-context";

const vehicleLinks = [
  { label: "City Passenger Rickshaw", href: "/vehicles/city-passenger-rickshaw" },
  { label: "Deluxe Passenger Rickshaw", href: "/vehicles/deluxe-passenger-rickshaw" },
  { label: "Cargo Rickshaw", href: "/vehicles/cargo-rickshaw" },
  { label: "Highway Rickshaw", href: "/vehicles/highway-rickshaw" },
];

const partLinks = [
  { label: "Motors", href: "/parts" },
  { label: "Controllers", href: "/parts" },
  { label: "Batteries", href: "/parts" },
  { label: "Battery Components", href: "/parts" },
  { label: "Other Parts", href: "/parts" },
];

const resourceLinks = [
  { label: "Brochure", href: "/resources" },
  { label: "Blog", href: "/blog" },
  { label: "FAQs", href: "/faqs" },
  { label: "News & Events", href: "/news" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isLoggedIn, isAdmin, logout, loading } = useAuth();
  const router = useRouter();

  async function handleLogout() {
    await logout();
    setMobileOpen(false);
    router.push("/");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <Logo />

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/about">About Us</NavLink>
          <NavDropdown label="Vehicles" links={vehicleLinks} viewAllHref="/vehicles" />
          <NavDropdown label="Parts & Components" links={partLinks} viewAllHref="/parts" />
          <NavLink href="/technology">Technology</NavLink>
          <NavDropdown label="Resources" links={resourceLinks} />
          <NavLink href="/contact">Contact</NavLink>
        </div>

        {/* Right side */}
        <div className="hidden items-center gap-3 lg:flex">
          <button className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary">
            <Globe className="h-4 w-4" />
            EN
            <ChevronDown className="h-3 w-3" />
          </button>

          {!loading && (
            <>
              {isLoggedIn ? (
                <>
                  {isAdmin && (
                    <Link href="/admin">
                      <Button variant="secondary" size="sm">
                        <LayoutDashboard className="h-4 w-4" />
                        Admin
                      </Button>
                    </Link>
                  )}

                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand-light">
                      {user?.fullName?.charAt(0) ?? "U"}
                    </div>
                    <span className="text-sm font-medium text-text-primary">
                      {user?.fullName}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
                  >
                    Login
                  </Link>
                  <Link href="/login?tab=register">
                    <Button variant="secondary" size="sm">Create Account</Button>
                  </Link>
                </>
              )}
            </>
          )}

          <Link href="/contact">
            <Button size="sm">
              Get a Quote
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="text-text-primary lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <MobileLink href="/" onClick={() => setMobileOpen(false)}>Home</MobileLink>
            <MobileLink href="/about" onClick={() => setMobileOpen(false)}>About Us</MobileLink>
            <MobileLink href="/vehicles" onClick={() => setMobileOpen(false)}>Vehicles</MobileLink>
            <MobileLink href="/parts" onClick={() => setMobileOpen(false)}>Parts & Components</MobileLink>
            <MobileLink href="/technology" onClick={() => setMobileOpen(false)}>Technology</MobileLink>
            <MobileLink href="/contact" onClick={() => setMobileOpen(false)}>Contact</MobileLink>

            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
              {isLoggedIn ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand/20 text-sm font-semibold text-brand-light">
                      {user?.fullName?.charAt(0) ?? "U"}
                    </div>
                    <div className="text-sm">
                      <div className="font-medium text-text-primary">{user?.fullName}</div>
                      <div className="text-xs text-text-muted">{user?.role?.name}</div>
                    </div>
                  </div>
                  {isAdmin && (
                    <Link href="/admin" onClick={() => setMobileOpen(false)}>
                      <Button variant="secondary" size="sm" className="w-full">
                        <LayoutDashboard className="h-4 w-4" /> Admin Dashboard
                      </Button>
                    </Link>
                  )}
                  <Button variant="secondary" size="sm" className="w-full" onClick={handleLogout}>
                    <LogOut className="h-4 w-4" /> Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    <Button variant="secondary" size="sm" className="w-full">Login</Button>
                  </Link>
                  <Link href="/login?tab=register" onClick={() => setMobileOpen(false)}>
                    <Button variant="secondary" size="sm" className="w-full">Create Account</Button>
                  </Link>
                </>
              )}
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                <Button size="sm" className="w-full">Get a Quote</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="rounded-md px-3 py-2 text-sm text-text-secondary transition-colors hover:text-text-primary">
      {children}
    </Link>
  );
}

function NavDropdown({ label, links, viewAllHref }: { label: string; links: { label: string; href: string }[]; viewAllHref?: string }) {
  return (
    <div className="group relative">
      <button className="flex items-center gap-1 rounded-md px-3 py-2 text-sm text-text-secondary transition-colors group-hover:text-text-primary">
        {label}
        <ChevronDown className="h-3 w-3" />
      </button>
      <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100">
        <div className="w-56 rounded-card border border-line bg-surface-2 p-2 shadow-xl">
          {links.map((link) => (
            <Link key={link.label} href={link.href} className="block rounded-md px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-3 hover:text-text-primary">
              {link.label}
            </Link>
          ))}
          {viewAllHref && (
            <Link href={viewAllHref} className="mt-1 block rounded-md px-3 py-2 text-sm font-medium text-brand hover:bg-surface-3">
              View All
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

function MobileLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link href={href} onClick={onClick} className="rounded-md px-3 py-2.5 text-sm text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary">
      {children}
    </Link>
  );
}