import type { Metadata } from "next";
import AboutMe from "@/components/home/AboutMe";
import Banner from "@/components/home/Banner";
import Contact from "@/components/home/Contact";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import Workingprocess from "@/components/home/Workingprocess";
import Stats from "@/components/home/Stats";
import JsonLd from "@/components/seo/JsonLd";
import { createMetadata } from "@/lib/seo/metadata";
import { profilePageGraph } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site";
import Education from "@/components/home/Education";

export const metadata: Metadata = createMetadata({
  // No `title` here: the root layout's title.default is the home page title.
  description: siteConfig.description,
  path: "/",
  keywords: siteConfig.keywords,
});

export default function Home() {
  return (
    <main>
      <JsonLd data={profilePageGraph} />
      <Banner />
      <Stats />
      <AboutMe />
      <Skills />
      <Workingprocess />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
}
