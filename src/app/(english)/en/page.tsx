import type { Metadata } from "next";
import { landingMetadata } from "@/lib/seo";

export const metadata: Metadata = landingMetadata("en");

export { default } from "@/components/LandingPage";
