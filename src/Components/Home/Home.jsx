import React from 'react';
import { ArrowUpRight, Code, Rocket, Timer, Cpu, Layers, Flame } from 'lucide-react';
import HomeServicesSection from './HomeServicesSection';
import HeroSection from './HeroSection';
import WhyChooseUs from './WhyChooseUs';
import CTASection from './CTASection';

export default function Home() {
  return (
    <>
    
    <HeroSection />
    <HomeServicesSection />
    <WhyChooseUs />
    <CTASection />
    </>
  );
}