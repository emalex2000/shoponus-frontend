

import Footer from "../../components/Footer";
import Features from "../../components/Product";
import Hero from "../../components/Hero";
import CTA from "../../components/Categories";
import NavigationBar from "../../components/navbar-one";

export default function Home() {
  return (
    <>
    <div className="">
      <NavigationBar user={null}/>
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
    </>
  );
}
