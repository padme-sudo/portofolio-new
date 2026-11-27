import type { Metadata } from "next";
import { SniperScope } from "@/components/ui/sniper-scope";

export const metadata: Metadata = {
  title: "Play Games | Aditya Siagian",
  description: "A small shooting gallery — aim, zoom, hold your breath and break some bottles.",
};

export default function GamesPage() {
  return (
    <SniperScope homeHref="/">
      <p className="m-0 text-[12px] text-white/40">
        by{" "}
        <a
          href="https://aakashmehra.com/ref/sniperscope"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/70 underline-offset-4 hover:underline"
        >
          aakashmehra.com
        </a>
      </p>
    </SniperScope>
  );
}
