import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Orders from "@/components/Orders";
import Delivery from "@/components/Delivery";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingUI from "@/components/FloatingUI";
import { OrderProvider } from "@/components/OrderProvider";

export default function Home() {
  return (
    <OrderProvider>
      <Header />
      <main>
        <Hero />
        <Products />
        <Orders />
        <Delivery />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingUI />
    </OrderProvider>
  );
}
