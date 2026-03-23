import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Branches from "./components/Branches";
import Services from "./components/Services";
import NewsAndTips from "./components/NewsAndTips";
import Franchise from "./components/Franchise";
import FAQs from "./components/FAQs";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Branches />
        <Services />
        <NewsAndTips />
        <Franchise />
        <FAQs />
        <Testimonials />
        <ContactUs />
        <Footer />
      </main>
    </div>
  );
}

export default App;
