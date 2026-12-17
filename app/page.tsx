import { Navigation, Footer, CookieConsent } from "@/components/layout";
import { getArticles } from "@/lib/articles";
import {
  Hero,
  Statistics,
  About,
  AISection,
  Contacts,
  Team,
  Services,
  Process,
  References,
  Contact,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navigation showArticles={getArticles().length > 0} />

      <main>
        <Hero />
        <Statistics />
        <About />
        <AISection />
        <Contacts />
        <Team />
        <Services />
        <Process />
        <References />
        <Contact />
      </main>

      <Footer />
      <CookieConsent />
    </>
  );
}
