import React from "react";
import HeroSection from "./components/HeroSection/HeroSection";
import FeaturesSection from "./components/FeaturesSection/FeaturesSection";
import UseCasesSection from "./components/UseCasesSection/UseCasesSection";
import TestimonialSection from "./components/TestimonialSection/TestimonialSection";
import PricingSection from "./components/PricingSection/PricingSection";
import "./styles/global.css";

function App() {
    return (
        <main>
            <HeroSection />
            <FeaturesSection />
            <UseCasesSection />
            <TestimonialSection />
            <PricingSection />
        </main>
    );
}

export default App;
