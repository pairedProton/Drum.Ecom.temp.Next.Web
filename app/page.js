import Header from "../components/Header";
import Hero from "../components/Hero";
import CategorySection from "../components/CategorySection";
import ProductSection from "../components/ProductSection";
import FeatureHighlights from "../components/FeatureHighlights";
import CrunchBanner from "../components/CrunchBanner";
import GiftSection from "../components/GiftSection";
import RecipeSection from "../components/RecipeSection";
import OurStorySection from "../components/OurStorySection";
import RealStoriesSection from "../components/RealStoriesSection";
import ReviewsSection from "../components/ReviewsSection";
import BlogsSection from "../components/BlogsSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <CategorySection />
      <ProductSection />
      <FeatureHighlights />
      <CrunchBanner />
      <GiftSection />
      <RecipeSection />
      <OurStorySection />
      <RealStoriesSection />
      <ReviewsSection />
      <BlogsSection />
      <Footer />
    </div>
  );
}
