import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Globe, Share2, Radio } from "lucide-react";

/**
 * Site-wide footer with contact lines, navigation resources, and social links.
 */
export function Footer() {
  return (
    <footer className="border-t border-[#1D354D] bg-[#0E2235] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <svg
                width="32"
                height="32"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <rect width="36" height="36" rx="8" fill="#0B6E75" />
                <path
                  d="M18 8v20M10 18h16"
                  stroke="#FFFFFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="27" cy="9" r="3.5" fill="#C84B11" />
              </svg>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                HarborAid
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B8CAD9]">
              Coordinated post-disaster relief logistics connecting verified donor pledges with local emergency response teams across flood, storm, and displacement zones.
            </p>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white">
              Relief Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8CAD9]">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/donations" className="hover:text-white transition-colors">
                  All Donation Campaigns
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Coordinator Dashboard
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Create Donor Account
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white">
              Coordination Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#B8CAD9]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>House 14, Road 6, Dhanmondi Relief Hub, Dhaka 1205</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>+880 1700-448210 (24/7 Dispatch)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                <span>dispatch@harboraid.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-white">
              Field Channels & Resources
            </h3>
            <p className="mt-4 text-sm text-[#B8CAD9]">
              Follow verified dispatch logs, warehouse audits, and regional preparedness bulletins.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://harboraid.org"
                target="_blank"
                rel="noreferrer"
                aria-label="HarborAid Field Portal"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#284766] text-[#B8CAD9] transition-colors hover:border-[#22D3EE] hover:text-white"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://harboraid.org/bulletins"
                target="_blank"
                rel="noreferrer"
                aria-label="HarborAid Emergency Bulletins"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#284766] text-[#B8CAD9] transition-colors hover:border-[#22D3EE] hover:text-white"
              >
                <Radio className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://harboraid.org/share"
                target="_blank"
                rel="noreferrer"
                aria-label="Share Relief Campaigns"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#284766] text-[#B8CAD9] transition-colors hover:border-[#22D3EE] hover:text-white"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1D354D] pt-6 text-xs text-[#9BB2C7] sm:flex-row sm:items-center">
          <p>Copyright {new Date().getFullYear()} HarborAid Humanitarian Coordination Network.</p>
          <p>Direct Field Logistics. Verified Supply Chains. Public Ledger Transparency.</p>
        </div>
      </div>
    </footer>
  );
}
