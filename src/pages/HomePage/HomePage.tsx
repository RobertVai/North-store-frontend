import BenefitsSection from "../../components/home/BenefitsSection/BenefitsSection";
import CampaignSection from "../../components/home/CampaignSection/CampaignSection";
import CategorySection from "../../components/home/CategorySection/CategorySection";
import HeroSection from "../../components/home/HeroSection/HeroSection";
import NewArrivalsSection from "../../components/home/NewArrivalsSection/NewArrivalsSection";
import NewsletterSection from "../../components/home/NewsletterSection/NewsletterSection";

const HomePage = () => {
  return (
    <>
      <HeroSection />

      <NewArrivalsSection />

      <CategorySection />

      <CampaignSection />

      <BenefitsSection />

      <NewsletterSection />
    </>
  );
};

export default HomePage;
