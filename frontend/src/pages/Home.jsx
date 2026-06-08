import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Benefits from "../components/Benefits";
import About from "../components/About";
import Products from "../components/Products";
import OrderForm from "../components/OrderForm";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <About />
        <Products />
        <OrderForm />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
