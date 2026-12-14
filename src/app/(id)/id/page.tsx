import type { Metadata } from "next";
import { landingMetadata } from "@/lib/seo";

export const metadata: Metadata = landingMetadata("id");

export { default } from "@/components/LandingPage";
