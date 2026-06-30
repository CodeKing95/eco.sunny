import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";
import Category from "./components/Category";
import Category2 from "./components/Category2";
import Services from "./components/Services";
import Banner from "./components/Banner";
import Products from "./components/Products";
import headphone from "./assets/website/ear.jpg";
import CartPage from "./pages/CartPage";
import { Toaster } from "react-hot-toast";
import TopProducts from "./components/TopProduct";
import Blogs from "./components/Blog";
import Partnership from "./components/Partnership";
import Footer from "./components/Footer";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSummary from "./pages/OrderSummary";
import { ProductsData } from "./components/Products";
import ProductDetails from "./pages/ProductDetails";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types/database.types";

const supabase = createClient<Database>(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
);


const BannerData = {
  discount: "30% OFF",
  title: "Fine Smile",
  date: "30 Jan to 10 Feb",
  image: headphone,
  title2: "Air Solo Bass",
  title3: "Winter Sale",
  title4: "Welcome and take our best tech product",
  bgColor: "#f42c37",
};


type Product = Database["public"]["Tables"]["products"]["Row"];

const App = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const { data, error } = await supabase
      .from("products")
      .select("*");

    if (error) {
      console.error(error);
    } else {
      setProducts(data ?? []);
    }
  }

  async function addProduct(newProduct: {
    title: string;
    price: number;
    image: string;
  }) {
    const { data, error } = await supabase
      .from("products")
      .insert([newProduct])
      .select();

    if (error) {
      console.error(error);
    } else {
      setProducts((prev) => [...prev, ...(data ?? [])]);
    }
  }

  
 
  return (
    <>
      <Navbar
       searchTerm={searchTerm}
       setSearchTerm={setSearchTerm}
       products={ProductsData}
       addProduct={addProduct}
       />
      <Toaster position="top-center" reverseOrder={false} />

      <Routes>
        <Route path="/" element={
          <main
          className="
            pt-16 sm:pt-20
            px-4 sm:px-6 lg:px-8
            max-w-7xl mx-auto
            space-y-16 sm:space-y-20">
            <Hero />
            <Category />
            <Category2 />
            <Services />
            <Banner data={BannerData} />
            <Products searchTerm={searchTerm} products={products} />
            <TopProducts />
            <Blogs />
            <Partnership />
            
            <Footer />
          </main>
        } />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-summary" element={<OrderSummary />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />


      </Routes>
    </>
  );
};

export default App;