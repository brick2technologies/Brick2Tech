// App.tsx
import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";


// Layout Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import SocialMediaBar from "./components/SocialMediaBar";
import EnquiryForm from "./components/EnquiryForm";

// Pages
import HomePage from "./components/Homepage";
import SearchPage from "./components/Searchpage";
import AboutUs from "./components/AboutUs";
import Careers from "./components/Careers";
import ContactUs from "./components/ContactUs";
import BlogPage from "./components/Blogs";
import FirstBlog from "./components/FirstBlog";
import SecondBlog from "./components/SecondBlog";

// Marketing
import BrandingPage from "./pages/marketing/BrandingPage";
import SEOPage from "./pages/marketing/SEOPage";
import DigitalMarketingPage from "./pages/marketing/DigitalMarketingPage";
import SocialMediaMarketingPage from "./pages/marketing/SocialMediaPage";
import PPCPage from "./pages/marketing/PPCPage";
import ContentMarketingPage from "./pages/marketing/ContentMarketing";
import SocialMediaManagement from "./pages/marketing/SocialMediaManagement";
import EmailMarketing from "./pages/marketing/EmailMarketing";
import InfluencerMarketing from "./pages/marketing/InfluencerMarketing";

// Development
import EcommerceWebsite from "./pages/development/EcommerceWebsite";
import WebDevelopmentPage from "./pages/development/WebDevelopment";
import WebHosting from "./pages/development/WebHosting";
import AppDevelopment from "./pages/development/AppDevelopment";

// Designing
import BrochureDesign from "./pages/designing/BrochureDesign";
import GraphicDesign from "./pages/designing/GraphicDesign";
import LogoDesign from "./pages/designing/LogoDesign1";
import ArchitectureDesignPage from "./pages/designing/ArchitectureDesign";

// Analytics
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

// Meta Pixel
import MetaPixel, { MetaPixelRouteTracker } from "./components/MetaPixel";

function App() {
 return (
    <div className="min-h-screen bg-white relative">
      
      

      <Header />
      <ScrollToTop />
      <SocialMediaBar />
      <EnquiryForm />

      {/* Content below snow */}
      <main className="relative z-10">
        <MetaPixel />
        <MetaPixelRouteTracker />
        <SpeedInsights />
        <Analytics />

        <AnimatePresence mode="wait">
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* Static Pages */}
            <Route path="/search" element={<SearchPage />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/blogs" element={<BlogPage />} />
            <Route path="/contact" element={<ContactUs />} />

            {/* Blogs */}
            <Route
              path="/blog/digital-marketing-agency-in-hyderabad"
              element={<FirstBlog />}
            />
            <Route
              path="/blog/social-media-marketing-agency-in-hyderabad"
              element={<SecondBlog />}
            />

            {/* Marketing */}
            <Route path="/services/marketing/branding" element={<BrandingPage />} />
            <Route path="/services/marketing/seo" element={<SEOPage />} />
            <Route path="/digital-marketing-companies" element={<DigitalMarketingPage />} />
            <Route path="/seo-services-hyderabad" element={<SEOPage />} />
            <Route path="/content-marketing" element={<ContentMarketingPage />} />
            <Route path="/social-media-management" element={<SocialMediaManagement />} />
            <Route
              path="/social-media-marketing-services"
              element={<SocialMediaMarketingPage />}
            />
            <Route path="/search-engine-marketing" element={<PPCPage />} />
            <Route path="/email-marketing" element={<EmailMarketing />} />
            <Route path="/influencer-marketing" element={<InfluencerMarketing />} />

            {/* Development */}
            <Route
              path="/ecommerce-website-services"
              element={<EcommerceWebsite />}
            />
            <Route
              path="/web-development-services"
              element={<WebDevelopmentPage />}
            />
            <Route path="/web-hosting-services" element={<WebHosting />} />
            <Route
              path="/app-development-services"
              element={<AppDevelopment />}
            />

            {/* Designing */}
            <Route
              path="/brochure-design-services"
              element={<BrochureDesign />}
            />
            <Route path="/graphic-design" element={<GraphicDesign />} />
            <Route path="/logo-design" element={<LogoDesign />} />
            <Route
              path="/architecture-design"
              element={<ArchitectureDesignPage />}
            />

            {/* 404 */}
            <Route
              path="*"
              element={
                <div className="flex items-center justify-center min-h-screen">
                  <Helmet>
                    <title>Page Not Found | Brick2Tech</title>
                    <meta
                      name="description"
                      content="The page you are looking for does not exist."
                    />
                  </Helmet>
                  <h1 className="text-4xl font-bold text-gray-800">
                    404 - Page Not Found
                  </h1>
                </div>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;
