import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Section from "@/src/components/common/Section";
import SocialIconLinks from "@/src/components/common/SocialIconLinks";
import { CONTACT, SITE_NAME, WORKING_HOURS } from "@/src/data/site";
import { getProducts } from "@/src/service/products";
import { LEGAL_LINKS, MAILTO_HREF, NAV_LINKS, TEL_HREF } from "@/src/lib/site-links";

const linkClass = "type-body-sm text-white/80 transition-colors hover:text-white";

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="type-overline mb-5 text-white/60">{title}</p>
      <ul className="flex flex-col gap-3">{children}</ul>
    </div>
  );
}

export default async function Footer() {
  // The footer lists the first few products; the full list is on /products.
  const products = (await getProducts().catch(() => ({ data: [] }))).data.slice(0, 6);
  return (
    <footer id="footer" className="bg-primary-dark text-white">
      <Section width="full" paddingX="gutter" className="pt-16 pb-8 lg:pt-20">
        {/* Columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="flex flex-col gap-6 ">
            <Image src="/logo/fasttrack-icon.png" alt="" aria-hidden width={511} height={331} sizes="62px" className="h-10 w-auto self-start" />
            <p className="type-body-sm max-w-xs text-white/80">
              Precision sheet metal and stainless steel fabrication, built to ISO standards in
              Sharjah, UAE.
            </p>
            <SocialIconLinks variant="dark" />
          </div>

          <Column title="Products">
            {products.map((product) => (
              <li key={product.slug}>
                <Link href={`/products/${product.slug}`} className={linkClass}>{product.title}</Link>
              </li>
            ))}
          </Column>

          <Column title="Company">
            {NAV_LINKS.filter((l) => l.href !== "/").map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>{link.label}</Link>
              </li>
            ))}
          </Column>

          <Column title="Contact">
            <li>
              <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} flex items-start gap-3`}>
                <MapPin aria-hidden size={16} className="mt-0.5 shrink-0" />
                <span>
                  {CONTACT.address.poBox}, {CONTACT.address.area}
                  <br />
                  {CONTACT.address.city}, UAE
                </span>
              </a>
            </li>
            <li>
              <a href={TEL_HREF} className={`${linkClass} flex items-center gap-3`}>
                <Phone aria-hidden size={16} className="shrink-0" />
                {CONTACT.phone.display}
              </a>
            </li>
            <li>
              <a href={MAILTO_HREF} className={`${linkClass} flex items-center gap-3`}>
                <Mail aria-hidden size={16} className="shrink-0" />
                {CONTACT.email}
              </a>
            </li>
            <li className="type-body-sm flex items-start gap-3 text-white/80">
              <Clock aria-hidden size={16} className="mt-0.5 shrink-0" />
              <dl className="flex flex-col">
                {WORKING_HOURS.map((row) => (
                  <div key={row.days} className="flex flex-wrap gap-x-2">
                    <dt>{row.days}:</dt>
                    <dd className="text-white">{row.hours}</dd>
                  </div>
                ))}
              </dl>
            </li>
          </Column>
        </div>

        {/* Large logo between two rules */}
        <div className="mt-14 flex justify-center border-y border-white/20 py-10 lg:mt-16 lg:py-12">
          <Link href="/" aria-label={`${SITE_NAME}, home`}>
            <Image
              src="/logo/fasttrack-logo-white.png"
              alt={SITE_NAME}
              width={1834}
              height={331}
              sizes="(min-width: 1024px) 444px, (min-width: 640px) 355px, 266px"
              className="h-12 w-auto sm:h-16 lg:h-20"
            />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-body-sm text-white/60">
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </footer>
  );
}
