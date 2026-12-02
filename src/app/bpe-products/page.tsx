import React from "react";
import { Metadata } from "next";
import CategoryProductsShowcase from "@/components/CategoryProductsShowcase";

export const metadata: Metadata = {
  title: "BPE Power Systems & BESS Solutions | VLOXIA Systems",
  description:
    "Explore BPE (Best Power Equipments) strategic partnership portfolio: Online UPS, Indoor BESS (1kVA–60kVA), and Outdoor Commercial Containerized BESS (50kW–4000kWh).",
};

export default function BpeProductsPage() {
  return (
    <CategoryProductsShowcase
      config={{
        categorySlug: "bpe-power",
        categories: ["bpe-power", "battery-storage"],
        partnerLogo: "/BPE_BESS_Products/bpe_logo.png",
        partnerLogoAlt: "BPE - Best Power Equipments",
        eyebrow: "Home / BPE STRATEGIC PARTNERSHIP",
        heroTitle: "Enterprise power & BESS by BPE",
        heroSubtitle:
          "Complete Best Power Equipments (BPE) product range: Indoor BESS (1 kVA – 60 kVA), Outdoor Commercial Containerized BESS (50 kW – 4 MWh), and Industrial Online UPS.",
        ribbonHighlights: [
          "10 Indoor BESS Models",
          "11 Outdoor BESS Models",
          "Industrial 3-Ph Online UPS",
          "Microgrid & EMS Ready",
        ],
        sectionEyebrow: "BPE (BEST POWER EQUIPMENTS) PORTFOLIO",
        sectionTitle: "Explore BPE Power & BESS Range",
        sectionSubtitle:
          "Filter across Indoor BESS, Outdoor Commercial BESS, and Industrial Online UPS. Live-synced with our inventory and Admin Panel.",
        filterTabs: [
          { id: "all", label: "All BPE Products" },
          { id: "indoor", label: "Indoor BESS (10)" },
          { id: "outdoor", label: "Outdoor BESS (11)" },
          { id: "ups", label: "Online UPS" },
          { id: "1-phase", label: "1-Phase" },
          { id: "3-phase", label: "3-Phase" },
        ],
        inquiryType: "BPE_PRODUCT",
        inquiryHeading: "Request a BPE Systems Quote",
        inquirySubheading:
          "Submit your kVA / kWh capacity or industrial backup requirements for an official BPE x VLOXIA quotation.",
        turnkeyPoints: [
          {
            title: "Official BPE Strategic Partner",
            desc: "Genuine BPE power electronics & BESS hardware with OEM warranty and factory spares.",
          },
          {
            title: "1 kVA to 4 MWh Scalability",
            desc: "From wall-mount residential ESS to multi-megawatt containerized outdoor BESS.",
          },
          {
            title: "Pan-India EPC & 24×7 AMC",
            desc: "Site load audit, installation, EMS integration, and preventive maintenance across India.",
          },
        ],
      }}
    />
  );
}
