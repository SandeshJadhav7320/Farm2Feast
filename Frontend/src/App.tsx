
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ProtectedRoute from "@/components/ProtectedRoute";

// Home page components
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import Products from "@/components/Products";
import Features from "@/components/Features";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonials";
import B2B from "@/components/B2B";

// Customer pages
import SignIn from "@/data/SignIn";
import SignUp from "@/data/SignUp";
import Cart from "@/data/Cart";
import Shop from "@/data/Shop";
import MyOrders from "@/data/MyOrders";
import Checkout from "@/data/Checkout";
import ProductDetails from "./data/ProductDetails";
import UserFeedback from "@/components/UserFeedback"; 


// Admin pages
import AdminDashboard from "@/admin/AdminDashboard";
import AddProduct from "@/admin/AddProduct";
import ProductManagement from "@/admin/ProductManagement";
import OrdersManagement from "@/admin/OrdersManagement";

// Customer AI Assistant
import AIChatAssistant from "./ai-assistant/components/AIChatAssistant";
import CategoryManagement from "./admin/CategoryManagement";
import AddPremiumMakhana from "@/admin/AddPremiumMakhana";
import ManagePremiumMakhana from "@/admin/ManagePremiumMakhana";
import AdminFeedback from "./admin/AdminFeedback";
import WholesaleEnquiries from "./admin/WholesaleEnquiries";


// Home page

function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#030906] text-white">
      <Navbar />

      <main
        className="relative isolate bg-[#030906] text-white"
        style={{
          background: `
            radial-gradient(ellipse at 15% 15%, rgba(10,90,48,0.18), transparent 40%),
            radial-gradient(ellipse at 85% 45%, rgba(15,75,45,0.16), transparent 42%),
            linear-gradient(180deg, #030906 0%, #07130c 50%, #030906 100%)
          `,
        }}
      >
        <Hero />
        <Stats />
        <Marquee />
        <Products />
        <Features />
        <Story />
        <Testimonials />
        <B2B />
        {/* <UserFeedback/> */}
      </main>

      <Footer />
      <AIChatAssistant />
    </div>
  );
}


// Layout for customer pages
function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-cream-50 overflow-x-hidden">
      <Navbar />

      <main>{children}</main>

      <Footer />

      {/* Customer AI Assistant on customer pages */}
      <AIChatAssistant />
    </div>
  );
}

// Main App
export default function App() {
  return (
    <BrowserRouter>
      
      <ScrollToTop />

      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* CUSTOMER PAGES */}
        <Route
          path="/shop"
          element={
            <PublicLayout>
              <Shop />
            </PublicLayout>
          }
        />

        <Route
          path="/cart"
          element={
            <PublicLayout>
              <Cart />
            </PublicLayout>
          }
        />

        <Route
          path="/product/:id"
          element={
            <PublicLayout>
              <ProductDetails />
            </PublicLayout>
          }
        />

        <Route
          path="/my-orders"
          element={
            <PublicLayout>
              <MyOrders />
            </PublicLayout>
          }
        />

        {/* CUSTOMER LOGIN REQUIRED */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/checkout"
            element={
              <PublicLayout>
                <Checkout />
              </PublicLayout>
            }
          />
        </Route>

        {/* AUTHENTICATION */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* ADMIN PAGES - ADMIN ONLY */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route
            path="/admin/dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/products"
            element={<ProductManagement />}
          />

          <Route
            path="/admin/products/new"
            element={<AddProduct />}
          />

          <Route
            path="/admin/orders"
            element={<OrdersManagement />}
          />

          <Route
            path="/admin/categories"
            element={<CategoryManagement />}
          />

          <Route
            path="/admin/premium-products/new"
            element={<AddPremiumMakhana />}
          />

          <Route
            path="/admin/premium-products"
            element={<ManagePremiumMakhana />}
          />

          <Route
            path="/admin/feedback"
            element={<AdminFeedback />}
          />

          <Route
            path="/admin/wholesale-enquiries"
            element={<WholesaleEnquiries />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
