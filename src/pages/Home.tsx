import React from 'react';
import Hero from '../components/home/Hero';
import SocialProof from '../components/home/SocialProof';
import ProductHighlights from '../components/home/ProductHighlights';
import Lifestyle from '../components/home/Lifestyle';
import PromotionBanner from '../components/home/PromotionBanner';
import Newsletter from '../components/home/Newsletter';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <SocialProof />
      <ProductHighlights />
      <Lifestyle />
      <PromotionBanner />
      <Newsletter />
    </div>
  );
}
