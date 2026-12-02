import React from "react";
import { Metadata } from "next";
import CategoryProductsShowcase from "@/components/CategoryProductsShowcase";

export const metadata: Metadata = {
  title: "BESS & Lithium Battery Energy Storage Catalogue | VLOXIA Systems",
  description:
    "Explore 21 Indoor & Outdoor Commercial BESS models (1 kVA to 4,000 kWh Containerized ESS) by BPE & VLOXIA Systems.",
};

export default function BessProductsPage() {
  return (
    <CategoryProductsShowcase
      config={{
        categorySlug: "battery-storage",
        partnerLogo: "/BPE_BESS_Products/bpe_logo.png",
        partnerLogoAlt: "BPE - Best Power Equipments",
        eyebrow: "Home / BESS & LITHIUM STORAGE",
        heroTitle: "Indoor & Outdoor BESS energy storage",
        heroSubtitle:
          "Complete range of 21 Indoor Stackable/Wall-Mount ESS (1 kVA–60 kVA) and Outdoor Commercial Containerized BESS (50 kW–4 MWh) powered by Grade-A LiFePO4 chemistry.",
        ribbonHighlights: [
          "10 Indoor BESS (1–60 kVA)",
          "11 Outdoor BESS (50kW–4MWh)",
          "Grade-A LiFePO4 + Smart BMS",
          "Solar & Microgrid Ready",
        ],
        sectionEyebrow: "INDOOR & OUTDOOR BESS PORTFOLIO",
        sectionTitle: "Explore BESS Storage Products",
        sectionSubtitle:
          "Browse all Indoor (1-Phase & 3-Phase) and Outdoor Containerized BESS models. View technical specs or submit a direct project enquiry.",
        filterTabs: [
          { id: "all", label: "All BESS Models" },
          { id: "indoor", label: "Indoor BESS (10)" },
          { id: "outdoor", label: "Outdoor BESS (11)" },
          { id: "1-phase", label: "1-Phase" },
          { id: "3-phase", label: "3-Phase" },
        ],
        inquiryType: "BESS_PRODUCT",
        inquiryHeading: "Request a BESS Energy Storage Quote",
        inquirySubheading:
          "Share your backup kWh requirement, peak-shaving load, or solar hybrid setup for custom sizing and OEM pricing.",
        turnkeyPoints: [
          {
            title: "Indoor & Outdoor Certified",
            desc: "Wall-mount & rack-mount indoor units plus IP-rated containerized outdoor BESS.",
          },
          {
            title: "Modular Parallel Expansion",
            desc: "Scale seamlessly from 1 kVA home backup to 4,000 kWh industrial & utility plants.",
          },
          {
            title: "Smart EMS & Hybrid Ready",
            desc: "CAN/RS485/Modbus communication with solar PV inverters and diesel-hybrid microgrids.",
          },
        ],
      }}
    />
  );
}
