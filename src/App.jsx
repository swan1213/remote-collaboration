import Header from "./components/Header";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import News from "./components/News";
import Foundation from "./components/Foundation";
import Services from "./components/Services";
import WhyUs from "./components/WhyUs";
import { Process, Stack } from "./components/Process";
import { Partnership, Values } from "./components/Partnership";
import { Team, Company } from "./components/Team";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Industries />
        <News />
        <Foundation />
        <Services />
        <WhyUs />
        <Process />
        <Stack />
        <Partnership />
        <Values />
        <Team />
        <Company />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
