"use client";

import Image from "next/image";
import Marquee from "react-fast-marquee";
import type { Client } from "@/src/types";

/** Endless strip of client logos (react-fast-marquee, as on the beach hotel site). */
export default function ClientMarquee({ clients }: { clients: Client[] }) {
  return (
    <Marquee speed={40} pauseOnHover gradient gradientColor="#f5f7fa" gradientWidth={80} autoFill>
      {clients.map((client) => (
        <div key={client.name} className="mx-3 flex h-24 w-44 items-center justify-center border border-line bg-white px-5">
          <Image
            src={client.logo}
            alt={client.name}
            width={160}
            height={80}
            className="max-h-16 w-auto object-contain grayscale opacity-70 transition duration-300 hover:grayscale-0 hover:opacity-100"
          />
        </div>
      ))}
    </Marquee>
  );
}
