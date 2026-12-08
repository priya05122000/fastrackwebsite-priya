"use client";

import { useState } from "react";
import Image from "next/image";
import Marquee from "react-fast-marquee";
import type { Client } from "@/src/types";

/** One logo tile. If its image file can't be loaded, the tile is left out instead of showing a broken box. */
function ClientLogo({ client }: { client: Client }) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <div className="mx-3 flex h-24 w-44 items-center justify-center border border-line bg-white px-5">
      <Image
        src={client.logo}
        alt={client.name}
        width={160}
        height={80}
        onError={() => setFailed(true)}
        className="max-h-16 w-auto object-contain grayscale opacity-70 transition duration-300 hover:grayscale-0 hover:opacity-100"
      />
    </div>
  );
}

/** Endless strip of client logos (react-fast-marquee, as on the beach hotel site). */
export default function ClientMarquee({ clients }: { clients: Client[] }) {
  return (
    <Marquee speed={40} pauseOnHover gradient gradientColor="#f5f7fa" gradientWidth={80} autoFill>
      {clients.map((client) => (
        <ClientLogo key={client.name} client={client} />
      ))}
    </Marquee>
  );
}
