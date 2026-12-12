import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestJWT from "@/components/TestJWT";

export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <FeaturedMenu></FeaturedMenu>
      <CategoriesSection></CategoriesSection>
      <WhyChooseUs></WhyChooseUs>
      <HowItWorks></HowItWorks>
      <h1>JWT Testing</h1>
      <TestJWT />
    </div>
  );
}
