import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Ruler } from "./components/Ruler";
import { Services } from "./components/Services";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Ruler />
        <Services />
        <Gallery />
        <Ruler dark />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
