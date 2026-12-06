import type { Metadata } from "next";
import IznikLanding from "@/components/iznik-tiles/IznikLanding";
import AppJsonLd from "@/components/apps/AppJsonLd";
import { appUrl, iznikTilesApp } from "@/lib/apps";

const title = "Iznik Tiles: Ottoman Mansion";
const description =
  "Restore a ruined Ottoman mansion with the art of Iznik ceramics. Discover 18 Iznik motifs and their stories in your Tile Album, and earn tile shards on handcrafted puzzle boards. No timers, no lives.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: ["Iznik Tiles", "Iznik", "Ottoman mansion", "Iznik ceramics", "Turkish art", "puzzle", "İznik çinisi", "Osmanlı konağı"],
  alternates: { canonical: appUrl(iznikTilesApp) },
  openGraph: {
    type: "website",
    url: appUrl(iznikTilesApp),
    siteName: "Iznik Tiles",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function IznikTilesPage() {
  return (
    <>
      <AppJsonLd app={iznikTilesApp} description={description} genre="Puzzle" operatingSystem="iOS" />
      <IznikLanding />
    </>
  );
}
