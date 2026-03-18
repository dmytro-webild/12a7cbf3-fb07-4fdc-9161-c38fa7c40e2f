"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Award, Briefcase, Compass, Filter, Globe, Heart, Star, Users, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="mediumSizeLargeTitles"
      background="none"
      cardStyle="glass-elevated"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="layered"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Colleges Guide"
          navItems={[
            { name: "Home", id: "home" },
            { name: "Italy", id: "italy" },
            { name: "Germany", id: "germany" },
            { name: "Find Colleges", id: "finder" },
            { name: "Why Study", id: "benefits" }
          ]}
          button={{
            text: "Start Exploring",            href: "#hero"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Explore Top Colleges in Italy & Germany"
          description="Discover leading institutions, world-class courses, and vibrant academic environments tailored for your higher education journey across Europe."
          buttons={[
            { text: "Explore Colleges", href: "#italy" },
            { text: "Learn More", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-view-green-garden-clear-blue-sky-captured-paris-france_181624-21618.jpg?_wi=1"
          imageAlt="Modern university campus with students"
          showDimOverlay={false}
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Discover Your Higher Education Path"
          description="Our comprehensive platform provides a structured overview of premier colleges in Italy and Germany. Whether you're exploring institutions by region, academic focus, or language of instruction, we help you make informed decisions about your future in Europe's most respected universities."
          tag="Platform Overview"
          tagIcon={Star}
          tagAnimation="slide-up"
          useInvertedBackground={false}
          buttons={[
            { text: "Start Your Journey", href: "#italy" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="italy" data-section="italy">
        <FeatureCardSix
          title="Colleges in Italy"
          description="Explore leading institutions across Italy renowned for academic excellence, rich cultural heritage, and innovative research opportunities."
          tag="European Education"
          tagIcon={Compass}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "By Region",              description: "Discover colleges across Lombardy, Lazio, Tuscany and other Italian regions",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-teenage-boy-showing-peace-sign_23-2148225273.jpg?_wi=1",              imageAlt: "Italian university campus"
            },
            {
              id: 2,
              title: "By City",              description: "Find institutions in Rome, Milan, Florence, and other major Italian cities",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-teenage-boy-showing-peace-sign_23-2148225273.jpg?_wi=2",              imageAlt: "Rome city university"
            },
            {
              id: 3,
              title: "By Academic Focus",              description: "Explore programs in Engineering, Arts, Business, Medicine, and more",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-teenage-boy-showing-peace-sign_23-2148225273.jpg?_wi=3",              imageAlt: "Academic programs"
            },
            {
              id: 4,
              title: "By Language",              description: "Select institutions offering Italian or English-taught programs",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-teenage-boy-showing-peace-sign_23-2148225273.jpg?_wi=4",              imageAlt: "Language options"
            }
          ]}
          buttons={[
            { text: "Explore Italian Colleges", href: "#finder" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="germany" data-section="germany">
        <FeatureCardSix
          title="Colleges in Germany"
          description="Discover top German institutions offering exceptional education, strong industry connections, and cutting-edge research facilities."
          tag="German Excellence"
          tagIcon={Compass}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "By State",              description: "Find universities in Bavaria, Berlin, Baden-Württemberg, and throughout Germany",              imageSrc: "http://img.b2bpic.net/free-photo/zwinger-palace-dresden-night_1398-2647.jpg?_wi=1",              imageAlt: "German university"
            },
            {
              id: 2,
              title: "By City",              description: "Explore institutions in Berlin, Munich, Hamburg, Frankfurt, and more",              imageSrc: "http://img.b2bpic.net/free-photo/zwinger-palace-dresden-night_1398-2647.jpg?_wi=2",              imageAlt: "German city university"
            },
            {
              id: 3,
              title: "By Field of Study",              description: "Discover programs in Engineering, Data Science, Management, and STEM fields",              imageSrc: "http://img.b2bpic.net/free-photo/zwinger-palace-dresden-night_1398-2647.jpg?_wi=3",              imageAlt: "Engineering programs"
            },
            {
              id: 4,
              title: "By Program Language",              description: "Choose between German and English-language educational programs",              imageSrc: "http://img.b2bpic.net/free-photo/zwinger-palace-dresden-night_1398-2647.jpg?_wi=4",              imageAlt: "Program language options"
            }
          ]}
          buttons={[
            { text: "Explore German Colleges", href: "#finder" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="finder" data-section="finder">
        <ContactSplit
          tag="Smart Search"
          title="Find Colleges Based on Your Preference"
          description="Use our intelligent filter system to narrow down your options and discover the perfect college that matches your academic goals, location preferences, and study language."
          tagIcon={Filter}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          mediaPosition="right"
          inputPlaceholder="Enter your preferences..."
          buttonText="Find Your College"
          termsText="Filters include: Country, State/Region, City, Course Type, Language (English/Native), Institution Type (Public/Private)"
        />
      </div>

      <div id="benefits" data-section="benefits">
        <MetricCardThree
          title="Why Study in Italy & Germany"
          description="Experience world-class education in two of Europe's most prestigious higher education systems."
          tag="Key Benefits"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            {
              id: "1",              icon: Globe,
              title: "Globally Recognized",              value: "Top Universities"
            },
            {
              id: "2",              icon: Zap,
              title: "Academic Excellence",              value: "World-Class Research"
            },
            {
              id: "3",              icon: Briefcase,
              title: "Career Prospects",              value: "Strong Industry Links"
            },
            {
              id: "4",              icon: Users,
              title: "Cultural Diversity",              value: "Global Community"
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardOne
          title="Student Success Stories"
          description="Hear from students who have found their ideal college through our platform and are thriving in their European education journey."
          tag="Student Testimonials"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          testimonials={[
            {
              id: "1",              name: "Emma Schmidt",              role: "Engineering Student",              company: "Munich Technical University",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-people-posing-self-portrait-library_74855-1626.jpg"
            },
            {
              id: "2",              name: "Marco Rossi",              role: "Business Administration",              company: "Bocconi University Milan",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-girl-taking-selfie-library_23-2148448045.jpg"
            },
            {
              id: "3",              name: "Sophie Laurent",              role: "Art History Major",              company: "University of Florence",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-happy-people-outside_23-2149009327.jpg"
            },
            {
              id: "4",              name: "Lukas Weber",              role: "Data Science Student",              company: "Heidelberg University",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/person-preparing-get-driver-license_23-2150167571.jpg"
            },
            {
              id: "5",              name: "Giulia Moretti",              role: "Medicine Student",              company: "University of Rome",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/copy-space-playful-teenage-girl-with-book-head_23-2148448077.jpg"
            },
            {
              id: "6",              name: "Anna Fischer",              role: "Philosophy Graduate",              company: "Berlin Free University",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/blonde-girl-plugging-ears-with-index-fingers-sending-kisses-graduation-gown-cap-looking-happy_176474-82588.jpg"
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-view-green-garden-clear-blue-sky-captured-paris-france_181624-21618.jpg?_wi=2"
          imageAlt="Campus footer"
          logoText="Colleges Guide"
          copyrightText="© 2025 Colleges in Italy & Germany. All rights reserved."
          columns={[
            {
              title: "Platform",              items: [
                { label: "Home", href: "#home" },
                { label: "Colleges in Italy", href: "#italy" },
                { label: "Colleges in Germany", href: "#germany" },
                { label: "Find Colleges", href: "#finder" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Blog", href: "#" },
                { label: "FAQ", href: "#" },
                { label: "Guide", href: "#" },
                { label: "Support", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "Contact Us", href: "#" },
                { label: "Sitemap", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
