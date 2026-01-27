import Hero from "@/components/Hero"
import Header from "@/components/Header"
import Preloader from "@/components/Preloader"
import Marquee from "@/components/Marquee"
import ProductShowcase from "@/components/ProductShowcase"
import ProductInfo from "@/components/ProductInfo"
import Benefits from "@/components/Benefits"
import InteractiveExplainer from "@/components/InteractiveExplainer"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="font-poppins">
      <Preloader />
      <Header />
      <Hero />
      <Marquee />
      <ProductShowcase />
      <ProductInfo />
      <Benefits />
      <InteractiveExplainer />
      <Footer />
    </div>
  )
}
