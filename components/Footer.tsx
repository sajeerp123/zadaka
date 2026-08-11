import Image from "next/image";
import Link from "next/link";
import { navLinks } from "@/lib/navLinks";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-primary-dark text-slate-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-white">About the Organization</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Hope Forward Foundation partners with communities to deliver transparent,
            accountable aid. We connect generous sponsors with verified cases and
            ensure every contribution reaches those who need it most.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Image
              src="/seal.svg"
              alt="Organization seal"
              width={56}
              height={56}
              className="rounded-full bg-white/10 p-1"
            />
            <p className="text-xs text-slate-400">Registered non-profit · Est. 2010</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Contact Us</h2>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              Email:{" "}
              <a
                href="mailto:info@example.org"
                className="font-medium text-accent-light underline-offset-2 hover:underline"
              >
                info@example.org
              </a>
            </li>
            <li>Phone: +1 (555) 012-3456</li>
            <li>Address: 123 Compassion Avenue, Hope City</li>
          </ul>
        </div>

        <div className="space-y-4 md:col-span-2 lg:col-span-1">
          <h2 className="font-display text-xl font-bold text-white">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-slate-300 transition hover:text-accent-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Hope Forward Foundation. All rights reserved.
      </div>
    </footer>
  );
}
