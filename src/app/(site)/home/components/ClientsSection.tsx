import ClientMarquee from "@/src/components/common/ClientMarquee";
import Eyebrow from "@/src/components/common/Eyebrow";
import type { Client } from "@/src/types";

export default function ClientsSection({ clients }: { clients: Client[] }) {
  return (
    <div className="bg-surface section-y">
      <div className="mx-auto mb-10 max-w-2xl px-6 text-center">
        <Eyebrow align="center">Our clients</Eyebrow>
        <h2 className="type-display-sm capitalize tracking-[0.07em]! mt-4">Brands we work with</h2>
      </div>
      <ClientMarquee clients={clients} />
    </div>
  );
}
