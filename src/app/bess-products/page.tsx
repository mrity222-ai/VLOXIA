import React from "react";
import { Metadata } from "next";
import CategoryProductsShowcase from "@/components/CategoryProductsShowcase";

export const metadata: Metadata = {
  title: "BESS & Lithium Battery Energy Storage Catalogue | VLOXIA Systems",
  description:
    "Explore Grade-A LiFePO4 Battery Energy Storage Systems (BESS) for residential backup, solar integration, and commercial peak-shaving by VLOXIA Systems.",
};

export default function BessProductsPage() {
  return (
    <CategoryProductsShowcase
      config={{
        categorySlug: "battery-storage",
        eyebrow: "Home / BESS & LITHIUM STORAGE",
        heroTitle: "Automotive-grade BESS energy storage",
        heroSubtitle:
          "6,000+ cycle Grade-A LiFePO4 battery packs with active smart BMS, zero-maintenance indoor safety, and modular scalability for homes, solar plants, and commercial hubs.",
        ribbonHighlights: [
          "2.56 kWh – 80+ kWh Scalable",
          "6,000+ Cycle Life",
          "Smart Active BMS",
          "10-Year Design Lifespan",
        ],
        sectionEyebrow: "BESS & LITHIUM STORAGE PORTFOLIO",
        sectionTitle: "Explore BESS Storage Products",
        sectionSubtitle:
          "Live lithium battery storage catalogue synced directly with our inventory desk. Inspect technical specs, order directly when enabled, or submit an instant enquiry.",
        inquiryType: "BESS_PRODUCT",
        inquiryHeading: "Request a BESS Energy Storage Quote",
        inquirySubheading:
          "Share your backup kWh requirement or solar hybrid setup details for custom sizing, OEM pricing, and installation.",
        turnkeyPoints: [
          {
            title: "Grade-A LiFePO4 Safety",
            desc: "Zero acid fumes, thermal runaway protection, and multi-layer smart BMS balancing.",
          },
          {
            title: "Modular Parallel Expansion",
            desc: "Start with 2.56 kWh or 5.12 kWh and expand seamlessly up to commercial kWh/MWh banks.",
          },
          {
            title: "Hybrid Inverter Compatible",
            desc: "Seamless CAN/RS485 communication with leading solar hybrid inverters and microgrids.",
          },
        ],
      }}
    />
  );
}
