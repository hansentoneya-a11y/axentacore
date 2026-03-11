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
          "A collective of expert web developers, cloud architects, and UX designers dedicated to digital excellence.",
        icon: Users,
      },
      {
        title: "Who We Serve",
        description:
          "SaaS startups and modern enterprises seeking robust, scalable, and completely web-based infrastructures.",
        icon: Target,
      },
      {
        title: "What We Deliver",
        description:
          "Scalable SaaS applications, high-performance web platforms, and seamless cloud integrations.",
        icon: Package,
      },
      {
        title: "Our Mission",
        description:
          "To empower businesses by building the next generation of completely web-based solutions that define the future of digital commerce.",
        icon: Flag,
      },
    ],
    narrative: [
      {
        title: "Our Story",
        content:
          "Axenta Core was born from a passion for clean code and scalable architecture. We saw that the future of business was in the cloud, yet many companies were held back by legacy systems. Today, we build the web-based engines that power global industry leaders.",
      },
      {
        title: "Our Vision",
        content:
          "We envision a world where every business operation is seamlessly integrated through intelligent web applications. We strive to be the gold standard for cloud-native development and enterprise-grade web solutions.",
      },
      {
        title: "Our Goal",
        content:
          "To architect and deploy 1,000 mission-critical web applications by 2030. We are committed to pushing the boundaries of web technology, ensuring our clients stay at the cutting edge of digital innovation.",
      },
    ],
    leadership: {
      name: contactInfo.contactPerson,
      position: "Technical Founder & Principal Architect",
      bio: "With over 15 years of experience in full-stack engineering and cloud architecture, Kabir has architected complex web ecosystems for global tech leaders. He is a firm believer in the power of completely web-based solutions to transform business efficiency.",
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
      subtitle: "Let's Build Together",
      title: "Start Your Web Transformation",
      description:
        "Ready to move your business to the cloud? Our team is ready to architect your next completely web-based solution. Reach out and let's discuss your technical requirements.",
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
    "Custom Web Applications",
    "SaaS Product Development",
    "Enterprise Cloud Solutions",
    "Full-Stack E-commerce",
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
        name: "Standard Web",
        price: "2,500",
        period: "/project",
        description:
          "Essential web presence built for performance, security, and mobile connectivity.",
        isPopular: false,
        buttonText: "Get Started",
        features: [
          "Custom UI/UX Design",
          "Responsive Layout (Mobile/Tablet)",
          "SEO-Ready Architecture",
          "Contact Form Integration",
          "1 Year Technical Maintenance",
        ],
      },
      {
        id: 2,
        name: "Advanced SaaS",
        price: "7,500",
        period: "/project",
        description:
          "Scalable web applications with user authentication, databases, and custom logic.",
        isPopular: true,
        buttonText: "Build My App",
        features: [
          "Everything in Standard",
          "User Auth & Dashboard",
          "database & API Integration",
          "Cloud Infrastructure Setup",
          "Testing & Deployment Pipeline",
          "Priority Technical Support",
        ],
      },
      {
        id: 3,
        name: "Enterprise Cloud",
        price: "Custom",
        period: "",
        description:
          "Full-scale digital transformation for complex enterprise systems and high-traffic platforms.",
        isPopular: false,
        buttonText: "Consult Our Architects",
        features: [
          "Dedicated Architect Support",
          "High-Availability Cloud Setup",
          "Legacy System Migration",
          "Custom API & Microservices",
          "Advanced Security Audits",
          "24/7 Monitoring & Support",
        ],
      },
    ],
  },
};
