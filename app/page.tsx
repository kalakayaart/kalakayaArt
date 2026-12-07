import type { Metadata } from "next";
import OccurrenceLanding from "@/components/occurrence/OccurrenceLanding";

export const metadata: Metadata = {
  title: "Occurrence — Kailash K. Shrestha | Kalā Kāya",
  description: "Explore Occurrence before the Federal Democratic Republic of Nepal by Kailash K. Shrestha in a visual story from Kalā Kāya.",
  alternates: { canonical: "https://kalakaya.art/" },
};

export default function Page() {
  return <OccurrenceLanding />;
}
