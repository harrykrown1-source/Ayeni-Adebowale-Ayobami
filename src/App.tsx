import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Star, Quote } from "lucide-react";
import { Link } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import News from "./pages/News";
import Book from "./pages/Book";
import Academy from "./pages/Academy";
import VisibilityLab from "./pages/VisibilityLab";
import Events from "./pages/Events";
import About from "./pages/About";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Sitemap from "./pages/Sitemap";
import PR from "./pages/PR";
import SocialMedia from "./pages/SocialMedia";
import Marketplace from "./pages/Marketplace";
import Speaking from "./pages/Speaking";
import Onboarding from "./pages/Onboarding";
import VideoProduction from "./pages/VideoProduction";
import Branding from "./pages/Branding";
import Promotions from "./pages/Promotions";
import SubscriberRegistry from "./pages/SubscriberRegistry";
import Broadcast from "./pages/Broadcast";
import Profile from "./pages/Profile";
import EventCoverage from "./pages/EventCoverage";
import AICommandCenter from "./components/AICommandCenter";

export default function App() {
  return (
    <Router>
      <Layout>
        <AICommandCenter />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/visibility-lab" element={<VisibilityLab />} />
          <Route path="/news" element={<News />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/book" element={<Book />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/sitemap" element={<Sitemap />} />
          <Route path="/services/pr" element={<PR />} />
          <Route path="/services/social-media" element={<SocialMedia />} />
          <Route path="/services/video" element={<VideoProduction />} />
          <Route path="/services/branding" element={<Branding />} />
          <Route path="/services/event-coverage" element={<EventCoverage />} />
          <Route path="/broadcast" element={<Broadcast />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/speaking" element={<Speaking />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/promotions" element={<Promotions />} />
          <Route path="/registry" element={<SubscriberRegistry />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </Router>
  );
}
