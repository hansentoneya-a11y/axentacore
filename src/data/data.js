import { Flag } from "lucide-react";
import { MapPin } from "lucide-react";
import { Mail } from "lucide-react";
import { Phone } from "lucide-react";
import { Package } from "lucide-react";

import { Target, Users } from "lucide-react";
import contactInfo from "./contactInfo";
import { User } from "lucide-react";
import { Building2 } from "lucide-react";

export const data = {
  navigation: [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/service" },
    { name: "Contact", path: "/contact-us" },
  ],
  footer: {
    quickLinks: [
      { name: "Privacy Policy", path: "/privacy-policy" },
      { name: "Terms & Conditions", path: "/terms-conditions" },
      { name: "Refund Policy", path: "/refund-policy" },
    ],
  },
  about: {
    identity: [
      {
        title: "Who We Are",
        description:
          "A collective of strategists, designers, and data analysts obsessed with growth.",
        icon: Users,
      },
      {
        title: "Who We Serve",
        description:
          "Ambitious startups and established enterprises looking to scale their digital footprint.",
        icon: Target,
      },
      {
        title: "What We Deliver",
        description:
          "Measurable ROI, transparent reporting, and creative assets that turn heads.",
        icon: Package,
      },
      {
        title: "Our Mission",
        description:
          "To democratize access to enterprise-grade marketing strategies for businesses of all sizes.",
        icon: Flag,
      },
    ],
    narrative: [
      {
        title: "Our Story",
        content:
          " started in a small coffee shop with two laptops and a vision. We saw a gap in the market for agencies that actually cared about the bottom line, not just vanity metrics. Today, we are a global team driving millions in revenue for our clients.",
      },
      {
        title: "Our Vision",
        content:
          "We envision a digital world where authentic connection drives commerce. We strive to be the global standard for ethical, high-performance digital marketing, setting the benchmark for how brands interact with their audiences.",
      },
      {
        title: "Our Goal",
        content:
          "To help 1,000 businesses double their revenue through digital channels by 2030. We are committed to continuous learning, adapting to algorithms, and staying ahead of the curve so our clients never fall behind.",
      },
    ],
    leadership: {
      name: contactInfo.contactPerson,
      position: "Founder & CEO",
      bio: "With over 15 years of experience in digital strategy, Alex has led campaigns for Fortune 500 companies and disruptive startups alike. He believes in leadership through transparency and innovation.",
      image: "",
      contact: {
        email: contactInfo.email,
        phone: contactInfo.phone,
      },
    },
  },
  contactPage: {
    header: {
      title: "Contact Us",
      breadcrumb: "Contact",
    },
    section: {
      subtitle: "Get in Touch",
      title: "Let's Start a Conversation",
      description:
        "Have a project in mind or just want to say hi? We'd love to hear from you. Fill out the form or reach out directly.",
    },
    info: [
      // add company name and contact person
      {
        id: 1,
        title: "Company Name",
        value: contactInfo.companyName,
        subtext: "",
        icon: Building2,
        link: "#",
      },
      {
        id: 2,
        title: "Contact Person",
        value: contactInfo.contactPerson,
        subtext: "",
        icon: User,
        link: "#",
      },
      {
        id: 3,
        title: "Chat with us",
        value: contactInfo.email,
        subtext: "We respond within 24 hours",
        icon: Mail,
        link: `mailto:${contactInfo.email}`,
      },
      {
        id: 4,
        title: "Call us",
        value: contactInfo.phone,
        subtext: "Mon-Fri from 9am to 6pm",
        icon: Phone,
        link: `tel:${contactInfo.phone}`,
      },
      {
        id: 5,
        title: "Visit us",
        value: contactInfo.address,
        subtext: "",
        icon: MapPin,
        link: "#map",
      },
    ],
  },
  services: [
    "SEO Optimization",
    "Social Media Marketing",
    "PPC Advertising",
    "Content Marketing",
  ],
  servicePage: {
    header: {
      title: "Services",
      breadcrumb: "Services",
    },
  },
  pricing: {
    header: {
      subtitle: "Transparent Pricing",
      title: "Invest in Your Growth",
      description:
        "Choose a plan that fits your current stage. No hidden fees, just measurable results.",
    },
    tiers: [
      {
        id: 1,
        name: "Starter",
        price: "1,500",
        period: "/mo",
        description:
          "Perfect for small businesses looking to establish a solid digital foundation.",
        isPopular: false,
        buttonText: "Start Basic",
        features: [
          "Social Media Management (2 Platforms)",
          "Basic SEO Optimization",
          "Monthly Performance Report",
          "Email Support",
          "1 Blog Post Per Month",
        ],
      },
      {
        id: 2,
        name: "Growth",
        price: "3,500",
        period: "/mo",
        description:
          "Accelerate your market presence with paid ads and advanced content strategies.",
        isPopular: true,
        buttonText: "Start Growing",
        features: [
          "Everything in Starter",
          "PPC Campaign Management ($5k spend limit)",
          "Advanced SEO & Backlinking",
          "Content Marketing (4 Blogs/mo)",
          "Bi-Weekly Strategy Calls",
          "24/7 Priority Support",
        ],
      },
      {
        id: 3,
        name: "Enterprise",
        price: "Custom",
        period: "",
        description:
          "Full-service digital transformation for large organizations and franchises.",
        isPopular: false,
        buttonText: "Contact Sales",
        features: [
          "Dedicated Account Manager",
          "Unlimited Ad Spend Management",
          "Custom Brand Strategy",
          "Video Production & Motion Graphics",
          "Custom Dashboard Development",
          "Daily Slack Access",
        ],
      },
    ],
  },
};
