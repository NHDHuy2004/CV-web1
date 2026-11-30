import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Education } from "@/components/sections/education";
import { Objective } from "@/components/sections/objective";
import { Contact } from "@/components/sections/contact";
import { PHONE_DISPLAY } from "@/lib/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nguyen Ho Duc Huy",
  alternateName: "Nguyễn Hồ Đức Huy",
  url: siteUrl,
  telephone: PHONE_DISPLAY,
  jobTitle: "Hotel Receptionist",
  description:
    "Hospitality professional with hands-on experience in customer service, restaurant operations and hotel environments, seeking Front Desk and Night Receptionist roles.",
  knowsAbout: [
    "Customer Service",
    "Guest Communication",
    "Hotel Front Desk",
    "Night Reception",
    "Restaurant Service",
    "Teamwork",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Da Lat University",
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Objective />
        <Contact />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
