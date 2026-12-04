import { Facebook, Instagram } from "lucide-react";

import { brand, navigation } from "@/content/site";

import { Wordmark } from "./Wordmark";

const instagramUrl = "https://www.instagram.com/tbsnewaricuisine/";
const facebookUrl = "https://www.facebook.com/share/1MQ8RFLrTu/?mibextid=wwXIfr";
const supportPhone = "+977 9869217263";
const supportTelUrl = "tel:+9779869217263";
const supportWhatsAppUrl = "https://wa.me/9779869217263";
const supportEmail = "thebigsmokenewaricuisine@gmail.com";
const supportEmailUrl = `mailto:${supportEmail}`;

export function SiteFooter() {
  return (
    <footer className="bg-charcoal text-paper">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <Wordmark />

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="underline decoration-transparent underline-offset-8 transition-colors duration-300 hover:decoration-brand motion-reduce:transition-none"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-center gap-3">
            <h2 className="font-display text-xl font-semibold">Personal help &amp; support</h2>
            <p className="text-sm text-mist">Call or WhatsApp us at {supportPhone}</p>
            <p className="text-sm text-mist">
              Email us for support, suggestions or complaints at{" "}
              <a href={supportEmailUrl} className="block font-semibold break-words text-paper underline sm:inline decoration-paper/40 underline-offset-4 transition-colors hover:text-brand">
                {supportEmail}
              </a>
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={supportTelUrl} className="rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
                Call support
              </a>
              <a href={supportWhatsAppUrl} target="_blank" rel="noreferrer" className="rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
                WhatsApp support
              </a>
              <a href={supportEmailUrl} className="rounded-full border border-paper/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-brand hover:text-brand">
                Email us
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <h2 className="font-display text-xl font-semibold">Explore us</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit The Big Smoke Newari Cuisine on Instagram"
                className="inline-flex min-h-14 items-center gap-3 rounded-full border border-paper/25 px-7 py-4 text-base font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                <Instagram aria-hidden="true" className="size-6" />
                Instagram
              </a>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Visit The Big Smoke Newari Cuisine on Facebook"
                className="inline-flex min-h-14 items-center gap-3 rounded-full border border-paper/25 px-7 py-4 text-base font-semibold transition-colors hover:border-brand hover:text-brand"
              >
                <Facebook aria-hidden="true" className="size-6" />
                Facebook
              </a>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-paper/15 pt-8 text-center text-xs font-semibold tracking-[0.28em] text-mist uppercase">
          {brand.footerLine}
        </p>
      </div>
    </footer>
  );
}
