import Header from "./components/Header";
import Hero from "./components/Hero";
import { KuantamPoints, HowItWorks, KeyFeatures } from "./components/Sections";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import useReveal from "./hooks/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <KuantamPoints />
        <HowItWorks />
        <KeyFeatures />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
