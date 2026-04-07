"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="largeSmallSizeLargeTitles"
        background="none"
        cardStyle="gradient-mesh"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Expertise",
          id: "expertise",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Property Market India"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Redefining Luxury Living in Pune."
      description="Expert Guidance. Exclusive Access. Your Trusted Partner in Premium Real Estate."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=1",
          imageAlt: "Luxury High-rise Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg?_wi=1",
          imageAlt: "Modern Villa Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=2",
          imageAlt: "Luxury High-rise Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg?_wi=2",
          imageAlt: "Modern Villa Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=3",
          imageAlt: "Luxury High-rise Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg?_wi=3",
          imageAlt: "Modern Villa Pune",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg?_wi=4",
          imageAlt: "Modern Villa Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=4",
          imageAlt: "Luxury High-rise Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg?_wi=5",
          imageAlt: "Modern Villa Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=5",
          imageAlt: "Luxury High-rise Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-spacious-room-with-large-panoramic-window_7502-7289.jpg?_wi=6",
          imageAlt: "Modern Villa Pune",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=6",
          imageAlt: "Luxury High-rise Pune",
        },
      ]}
      buttons={[
        {
          text: "Book a Private Consultation",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
          alt: "Client 5",
        },
      ]}
      avatarText="Trusted by 135+ families"
      marqueeItems={[
        {
          type: "text",
          text: "Salunkhe Vihar Specialist",
        },
        {
          type: "text",
          text: "Luxury Concierge Service",
        },
        {
          type: "text",
          text: "Strategic Investments",
        },
        {
          type: "text",
          text: "First-Time Buyer Experts",
        },
        {
          type: "text",
          text: "NIBM Real Estate",
        },
      ]}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Supportive till the end",
        "Right home for the right price",
        "One-stop shop for real estate",
        "Excellent guidance",
        "Premium service",
        "Expert local knowledge",
        "Highly recommended",
      ]}
      title="Trusted by Hundreds"
      description="Join 135+ satisfied clients who rate us 5.0 stars for our seamless concierge service."
    />
  </div>

  <div id="expertise" data-section="expertise">
      <TextSplitAbout
      useInvertedBackground={true}
      title="The Heart of Pune Real Estate"
      description={[
        "With deep-rooted expertise in Salunkhe Vihar, NIBM, and South Pune, we provide unmatched local insights.",
        "Our concierge-style service ensures every transaction is discreet, professional, and tailored to your specific requirements.",
      ]}
    />
  </div>

  <div id="expert" data-section="expert">
      <TeamCardEleven
      textboxLayout="split"
      useInvertedBackground={false}
      groups={[
        {
          id: "leadership",
          groupTitle: "Founder",
          members: [
            {
              id: "kabir",
              title: "Kabir Shaikh",
              subtitle: "Principal Consultant",
              detail: "Kabir brings over a decade of luxury market expertise, specializing in tailor-made strategies for high-net-worth clients.",
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-holding-document_23-2149445754.jpg",
              imageAlt: "Kabir Shaikh",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/high-apartment-buildings-with-modern-design_1268-15586.jpg?_wi=7",
          imageAlt: "luxury high rise pune india exterior",
        },
      ]}
      title="Meet the Expert"
      description="Led by Kabir Shaikh, our agency prioritizes personalized attention, ensuring you are supported from inquiry to closing."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Residential Sales",
          description: "From high-rise luxury to modern villas, we curate the finest residential properties in Pune.",
          imageSrc: "http://img.b2bpic.net/free-photo/sensual-people-dancing-home_23-2147736741.jpg",
          imageAlt: "Residential Sales",
        },
        {
          title: "Investment Consulting",
          description: "Strategic asset advice tailored for growth and portfolio management in Pune's booming market.",
          imageSrc: "http://img.b2bpic.net/free-photo/complex-aerial-view-cityscape_23-2148975285.jpg",
          imageAlt: "Investment Consulting",
        },
        {
          title: "First-Time Home Buyers",
          description: "Kabir Shaikh’s personalized approach ensures first-time buyers feel confident, educated, and supported.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-couple-bought-new-house-holding-keys-new-home-moving-packing-boxes-relocating-focus-keys_197531-1630.jpg",
          imageAlt: "First-Time Home Buyers",
        },
      ]}
      title="Premium Consultancy Services"
      description="Professional, concierge-level support for every step of your real estate journey."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Address: Shop #3, Sunshree-E Society, NIBM Post Office Rd, Pune. Call or WhatsApp: +91 77678 88881"
      buttons={[
        {
          text: "WhatsApp Us Now",
          href: "https://wa.me/917767888881",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Property Market India"
      leftLink={{
        text: "© 2024 Property Market India",
        href: "#",
      }}
      rightLink={{
        text: "Privacy Policy",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
