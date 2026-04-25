"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyEight from '@/components/sections/feature/FeatureCardTwentyEight';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award, Building2, CheckCircle, Headphones, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "features",
        },
        {
          name: "Packages",
          id: "pricing",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Al Kabir Tours"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "radial-gradient",
      }}
      title="Your Sacred Journey, Perfectly Managed"
      description="At Al Kabir Tour and Travels, we provide premium Hajj and Umrah services with unwavering dedication, ensuring your spiritual journey is peaceful, comfortable, and memorable."
      kpis={[
        {
          value: "1000+",
          label: "Pilgrims Served",
        },
        {
          value: "99%",
          label: "Satisfaction Rate",
        },
        {
          value: "15+",
          label: "Years Experience",
        },
      ]}
      enableKpiAnimation={true}
      buttons={[
        {
          text: "Book Your Journey",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-ramadan-celebration-elements-scene_23-2151188187.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-man-listening-music-with-mobile-phone_23-2147860864.jpg",
          alt: "Happy man listening to music",
        },
        {
          src: "http://img.b2bpic.net/free-photo/successful-young-businessman-formal-outfit-with-sunglasses-talking-phone_181624-33457.jpg",
          alt: "Successful young businessman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-holding-boarding-pass-checking-his-mobile-phone_107420-95787.jpg",
          alt: "Smiling businessman checking phone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiley-man-talking-phone-medium-shot_23-2149272192.jpg",
          alt: "Smiley man talking on phone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-senior-woman-admiring-nature-while-hike_23-2149274886.jpg",
          alt: "Senior woman admiring nature",
        },
      ]}
      avatarText="Join 1000+ happy pilgrims"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Hajj Certified",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "24/7 Support",
          icon: Headphones,
        },
        {
          type: "text-icon",
          text: "Visa Ready",
          icon: CheckCircle,
        },
        {
          type: "text-icon",
          text: "Premium Hotels",
          icon: Building2,
        },
        {
          type: "text-icon",
          text: "Safety First",
          icon: Shield,
        },
      ]}
    />
  </div>

  <div id="about-metrics" data-section="about-metrics">
      <AboutMetric
      useInvertedBackground={true}
      title="Why Trust Al Kabir?"
      metrics={[
        {
          icon: CheckCircle,
          label: "Visa Support",
          value: "100%",
        },
        {
          icon: Shield,
          label: "Secure Bookings",
          value: "Safe",
        },
        {
          icon: Award,
          label: "Certified Agency",
          value: "Govt",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyEight
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Hajj Packages",
          subtitle: "Luxury and standard options for your convenience.",
          category: "Pilgrimage",
          value: "Premium",
        },
        {
          id: "f2",
          title: "Umrah Services",
          subtitle: "Tailor-made itineraries for your spiritual peace.",
          category: "Pilgrimage",
          value: "Custom",
        },
        {
          id: "f3",
          title: "Travel Management",
          subtitle: "Flights, visas, and seamless transportation arrangements.",
          category: "Support",
          value: "Full",
        },
      ]}
      title="Comprehensive Pilgrimage Services"
      description="We take care of every detail so you can focus on your worship. From visa processing to hotel arrangements, our expert team manages everything."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "p1",
          badge: "Most Popular",
          price: "Contact for Quote",
          subtitle: "Standard Umrah Package",
          features: [
            "Visa Assistance",
            "3-Star Hotel",
            "Airport Transfers",
          ],
          buttons: [
            {
              text: "Inquire Now",
              href: "#contact",
            },
          ],
        },
        {
          id: "p2",
          badge: "Luxury",
          price: "Contact for Quote",
          subtitle: "Luxury Hajj Experience",
          features: [
            "5-Star Accommodation",
            "VIP Logistics",
            "Dedicated Guide",
          ],
          buttons: [
            {
              text: "Inquire Now",
              href: "#contact",
            },
          ],
        },
      ]}
      title="Curated Pilgrimage Packages"
      description="Choose from our premium packages designed to provide maximum comfort and closeness to your spiritual destination."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sk Ishrak",
          handle: "Pilgrim",
          testimonial: "AL-KABIR TOUR AND TRAVELS made our Umrah journey easy and peaceful. Visa, flight, and hotel booking were perfectly managed.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-girl-talking-phone_23-2147605113.jpg",
        },
        {
          id: "t2",
          name: "Ayesha Khan",
          handle: "Pilgrim",
          testimonial: "Very professional Hajj and Umrah service provider. Great support, clear guidance, and comfortable arrangements.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-girl-with-hand-air_23-2148504829.jpg",
        },
        {
          id: "t3",
          name: "Mohammed Ali",
          handle: "Pilgrim",
          testimonial: "Strongly recommended for anyone looking for a worry-free spiritual journey. Everything was perfect.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-young-girls-together_23-2148421612.jpg",
        },
        {
          id: "t4",
          name: "Farhana Begum",
          handle: "Pilgrim",
          testimonial: "One of the best tour operators. Handled everything smoothly and were very helpful throughout.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-businessman-with-crossed-arms_23-2147955274.jpg",
        },
        {
          id: "t5",
          name: "Ibrahim Siddiqui",
          handle: "Pilgrim",
          testimonial: "Excellent service and deep understanding of the requirements. A very peaceful trip overall.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-nature_23-2148170243.jpg",
        },
      ]}
      title="Trusted by Thousands"
      description="Hear from our satisfied pilgrims who have experienced a seamless spiritual journey with us."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Saudi Tourism Authority",
        "IATA Approved",
        "Hajj Ministry Certified",
        "Global Flight Network",
        "Premium Hospitality Partners",
        "International Travel Alliance",
        "Safety First Insurance",
      ]}
      title="Recognized Excellence"
      description="Proud to be associated with leading industry providers to deliver your services."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you handle visa processing?",
          content: "Yes, we manage all visa requirements including documentation and submission.",
        },
        {
          id: "q2",
          title: "Are accommodations included?",
          content: "Yes, all our packages include premium hotel stay options located near the Haram.",
        },
        {
          id: "q3",
          title: "Can you customize packages?",
          content: "Absolutely, we specialize in tailoring itineraries to fit your specific needs and budgets.",
        },
      ]}
      title="Common Questions"
      description="Get answers to everything you need to know about preparing for your pilgrimage."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Contact Us"
      title="Ready to Start Your Journey?"
      description="Speak with our expert consultants today and start planning your sacred Hajj or Umrah pilgrimage with Al Kabir."
      buttons={[
        {
          text: "Call Us Now",
          href: "tel:+91XXXXXXXXXX",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Al Kabir Tours"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Hajj",
              href: "#",
            },
            {
              label: "Umrah",
              href: "#",
            },
            {
              label: "Visa Support",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Al Kabir Tour and Travels. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
