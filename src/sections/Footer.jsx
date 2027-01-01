import { ArrowRight, MessageCircle } from "lucide-react";
import { BRAND, CONTACT, SLOGAN } from "../config/site";
import { Logo } from "../components/Art";
import ContactList from "../components/ContactList";

const COLS = [
  {
    title: "Shop",
    links: [
      ["Order now", "#/shop"],
      ["Packs & prices", "#/shop"],
      ["How to use", "#home"],
      ["Bulk orders", "#/contact?bulk"],
      ["Become a distributor", "#/contact?bulk"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "#/about"],
      ["Ingredients", "#film"],
      ["Contact us", "#/contact"],
      ["Account login", "#/login"],
      ["My dashboard", "#/dashboard"],
      ["Admin console", "#/admin"],
    ],
  },
  {
    title: "Policies",
    links: [
      ["Privacy Policy", "#/privacy"],
      ["Shipping & Delivery", "#/shipping"],
      ["Returns, Refunds & Cancellation", "#/returns"],
      ["Terms & Conditions", "#/terms"],
    ],
  },
];

export default function Footer({ page }) {
  // bulk invite on Shop, About and policy pages (Contact has the full section)
  const band = page !== "home" && page !== "contact";
  return (
    <footer className="bg-forest text-ivory">
      {/* highlighted trade band */}
      {band && (
        <div className="bg-[#f3dc8f] text-[#14321c]">
          <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-5 px-5 py-8 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1f5a24]">
                Distribution & bulk orders
              </p>
              <p className="mt-1 text-2xl font-extrabold leading-tight lg:text-3xl">
                Bring INHALE to your customers.
              </p>
              <p className="mt-1 text-sm text-[#14321c]/80">
                Distributors, wholesalers, retailers, pharmacies, online sellers
                and corporate buyers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#/contact?bulk"
                className="btn h-12 bg-[#14321c] px-6 font-bold text-white hover:bg-[#1f5a24]"
              >
                Enquire now <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent("Hi INHALE, I am interested in distribution / bulk orders.")}`}
                target="_blank"
                rel="noreferrer"
                className="btn h-12 border-2 border-[#14321c] px-6 font-bold text-[#14321c] hover:bg-[#14321c]/5"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-[1240px] px-5 pb-32 pt-16 lg:px-8 lg:pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/70">
              {BRAND.tagline} {SLOGAN}
            </p>
            <div className="mt-6">
              <ContactList dark />
            </div>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f3dc8f]">
                {c.title}
              </p>
              <ul className="mt-5 space-y-3 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={`transition-colors hover:text-[#f3dc8f] ${href === "#/contact?bulk" ? "font-bold text-[#f3dc8f]" : "text-ivory/75"}`}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-14 max-w-3xl text-xs leading-relaxed text-ivory/50">
          INHALE is an aromatic herbal inhaler intended for a refreshing
          experience. Read the product instructions before use and use only as
          directed on the packaging. It is not intended to diagnose, treat, cure
          or prevent any disease.
        </p>
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row">
          <p>
            © {BRAND.year} {BRAND.name}. Owned and operated by {CONTACT.company}
            . All rights reserved.
          </p>
          <p>Prices in Indian Rupees (INR). Payments secured by Razorpay.</p>
          <p>
            Designed and developed by{' '}
            <a href="https://autofyagency.in" target="_blank" rel="noopener" className="font-semibold text-[#f3dc8f] hover:underline">
              autofyagency
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
