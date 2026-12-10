import Image from "next/image";
import Link from "next/link";
import Section from "@/src/components/common/Section";
import SocialIconLinks from "@/src/components/common/SocialIconLinks";
import { CONTACT, SITE_NAME } from "@/src/data/site";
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
          <div className="flex flex-col gap-6 lg:justify-center">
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
              <a href={CONTACT.mapUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {CONTACT.address.poBox}, {CONTACT.address.area}
                <br />
                {CONTACT.address.city}, UAE
              </a>
            </li>
            <li><a href={TEL_HREF} className={linkClass}>{CONTACT.phone.display}</a></li>
            <li><a href={MAILTO_HREF} className={linkClass}>{CONTACT.email}</a></li>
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
