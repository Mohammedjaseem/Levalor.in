import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import HeroSection from "../../components/landing/HeroSection";
import AboutSection from "../../components/landing/AboutSection";
import PropertiesSection from "../../components/landing/PropertiesSection";
import AmenitiesSection from "../../components/landing/AmenitiesSection";
import RoomAmenitiesSection from "../../components/landing/RoomAmenitiesSection";
import GallerySection from "../../components/landing/GallerySection";
import ContactSection from "../../components/landing/ContactSection";
import TestimonialsSection from "../../components/landing/TestimonialsSection";
import FeaturesSection from "../../components/landing/FeaturesSection";
import UserLayout from "../../components/layout/UserLayout";

// Animation wrapper component
const AnimatedSection = ({ children, delay = 0 }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <motion.div
      ref={ref}
      animate={controls}
      initial="hidden"
      variants={{
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            delay: delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          },
        },
        hidden: { opacity: 0, y: 50 },
      }}
    >
      {children}
    </motion.div>
  );
};

function Home() {
  // Add smooth scrolling behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "auto";
    };
  }, []);

  return (
    <UserLayout showFooter={true} showFloatingButton={true}>
      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero Section - No animation delay for immediate impact */}
        <HeroSection />

        {/* About Section */}
        <AnimatedSection delay={0.1}>
          <AboutSection />
        </AnimatedSection>

        {/* Features Section */}
        <AnimatedSection delay={0.1}>
          <FeaturesSection />
        </AnimatedSection>

        {/* Properties Section */}
        <AnimatedSection delay={0.1}>
          <PropertiesSection />
        </AnimatedSection>

        {/* Amenities Section */}
        <AnimatedSection delay={0.1}>
          <AmenitiesSection />
        </AnimatedSection>

        {/* Room Amenities Section */}
        <AnimatedSection delay={0.1}>
          <RoomAmenitiesSection />
        </AnimatedSection>

        {/* Testimonials Section */}
        <AnimatedSection delay={0.1}>
          <TestimonialsSection />
        </AnimatedSection>

        {/* Gallery Section */}
        <AnimatedSection delay={0.1}>
          <GallerySection />
        </AnimatedSection>

        {/* Contact Section */}
        <AnimatedSection delay={0.1}>
          <ContactSection />
        </AnimatedSection>
      </div>
    </UserLayout>
  );
}

export default Home;
