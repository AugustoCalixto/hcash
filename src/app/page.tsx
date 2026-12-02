import AboutSection from "@/components/about-section";
import BenefitsSection from "@/components/benefits-section";
import SalesCalculator from "@/components/calculator";
import FeaturesSection from "@/components/features-section";
import Footer from "@/components/footer";
import HeroCrmSection from "@/components/hero-crm-section";
import HeroSection from "@/components/hero-section";
import HeroSystemSection from "@/components/hero-system-section";
import MosaicGrid from "@/components/mosaic-grid";
import PaymentMethods from "@/components/payment-methods";
import PricingPlans from "@/components/pricing-plans";
import PricingTable from "@/components/pricing-table";
import ProductComparison from "@/components/product-comparison";
import StatsSection from "@/components/stats-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function Home() {
    return (
        <>
            <div className="container mx-auto max-w-[1350px]">
                <HeroSection />
                <PaymentMethods />
                <BenefitsSection />
                <StatsSection />
                <PricingTable />
                <SalesCalculator />
                <ProductComparison />
                <TestimonialsSection />
                <HeroSystemSection />
                <MosaicGrid />
                <FeaturesSection />
                <AboutSection />
                <HeroCrmSection />
                <Footer />
            </div>
        </>
    );
}