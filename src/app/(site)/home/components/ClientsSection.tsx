import ClientMarquee from "@/src/components/common/ClientMarquee";
import type { Client } from "@/src/types";

export default function ClientsSection({ clients }: { clients: Client[] }) {
  return (
    <div className="border-y border-line bg-surface section-y">
      <ClientMarquee clients={clients} />
    </div>
  );
}
