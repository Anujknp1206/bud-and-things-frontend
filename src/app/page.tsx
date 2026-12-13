
import HeroSection from "@/components/home/hero/HeroSection";
import CategorySection from "@/components/home/category/ShopByCategory";
import BestSellers from "@/components/home/BestSellers";
import NewArrivals from "@/components/home/NewArrivals";
import DiscoveryQuiz from "@/components/home/discovery/DiscoveryQuiz";
import SomethingForMoment from "@/components/home/editorial/SomethingForMoment";
import FeaturedProduct from "@/components/home/rituals/FeaturedProduct";
import OurStory from "@/components/home/ourstory/OurStory";
import JournalSection from "@/components/home/journal/JournalSection";
import KnowUsSection from "@/components/home/know-us/KnowUsSection";
import NewsletterSection from "@/components/home/newsletter/NewsletterSection";
import MostLovedLoader from "@/components/home/most-loved/MostLovedLoader";
import SeasonalQuoteSection from "@/components/home/seasonal-quote/SeasonalQuoteSection";
import BenefitsSection from "@/components/home/benefits/BenefitsSection";
import SectionDivider from "@/components/home/common/SectionDivider/SectionDivider";

import { Suspense } from "react";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Suspense
        fallback={
          <section className="bt-hero bt-hero-loading">
            <div className="bt-hero-inner">
              <div className="bt-hero-visual">
                <div className="bt-hero-image-placeholder" />
              </div>
            </div>
          </section>
        }
      >
        <HeroSection />
      </Suspense>

      {/* Shop By Category */}
      <Suspense
        fallback={
          <section className="bt-category-section">
            <div className="bt-category-container">
              <p>Loading categories...</p>
            </div>
          </section>
        }
      >
        <CategorySection />
      </Suspense>

      <SectionDivider />

      {/* New Arrivals */}
      <NewArrivals />

      <SectionDivider />

      {/* Best Sellers */}
      <BestSellers />

      <SectionDivider />

      {/* Discovery Quiz */}
      <DiscoveryQuiz />

      <SectionDivider />

      {/* Something For Every Moment */}
      <SomethingForMoment />

      <SectionDivider />

      {/* Featured Product */}
      <FeaturedProduct />

      <SectionDivider />

      {/* Our Story */}
      <OurStory />

      <SectionDivider />

      {/* Journal */}
      <JournalSection />

      <SectionDivider />

      {/* Know Us */}
      <KnowUsSection />

      <SectionDivider />

      {/* Newsletter */}
      <NewsletterSection />

      <SectionDivider />

      {/* Most Loved */}
      <Suspense
        fallback={
          <section className="bt-most-loved-section">
            <div className="bt-most-loved-container">
              <h2 className="bt-most-loved-heading">
                Most loved
              </h2>
              <p>Loading popular products...</p>
            </div>
          </section>
        }
      >
        <MostLovedLoader />
      </Suspense>

      <SectionDivider />

      {/* Seasonal Quote */}
      <SeasonalQuoteSection />

      <SectionDivider />

      {/* Benefits */}
      <BenefitsSection />

      <SectionDivider />
    </>
  );
}
