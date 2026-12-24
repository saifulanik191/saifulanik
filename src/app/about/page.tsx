import type { Metadata } from "next";
import AboutSaiful from "@/components/about/AboutSaiful";
import { createMetadata } from "@/lib/seo/metadata";
import CreativeWork from "@/components/about/CreativeWork";

export const metadata: Metadata = createMetadata({
  title: {
    absolute: "About Saiful Anik | WordPress Developer in Dhaka",
  },
  description:
    "Saiful Anik is a WordPress website designer and developer in Dhaka, Bangladesh, with a BSc in EEE and experience in Elementor Pro and WooCommerce.",
  path: "/about",
  keywords: [
    "About Saiful Anik",
    "WordPress Website Designer in Dhaka",
    "WordPress Developer in Bangladesh",
    "Elementor Pro Developer",
    "WooCommerce Website Developer",
  ],
});

export default function AboutPage() {
  return (
    <main>
      <AboutSaiful />
      <CreativeWork />
    </main>
  );
}
