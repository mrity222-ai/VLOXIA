import React from "react";
import { Metadata } from "next";
import CategoryProductsShowcase from "@/components/CategoryProductsShowcase";

export const metadata: Metadata = {
  title: "BPE Power Systems & Online UPS Catalogue | VLOXIA Systems",
  description:
    "Explore BPE (Best Power Equipments) true double-conversion Online UPS, modular industrial power backup, and power conditioning solutions by VLOXIA Systems.",
};

export default function BpeProductsPage() {
  return (
    <CategoryProductsShowcase
      config={{
        categorySlug: "bpe-power",
        partnerLogo: "/BPE_BESS_Products/bpe_logo.png",
        partnerLogoAlt: "BPE - Best Power Equipments",
        eyebrow: "Home / BPE POWER SYSTEMS",
        heroTitle: "Enterprise Online UPS & power systems by BPE",
        heroSubtitle:
          "True double-conversion Online UPS, modular 3-phase industrial power backup, and critical power conditioning systems for data centers, hospitals, factories, and corporate offices.",
        ribbonHighlights: [
          "10 kVA – 30 kVA+ Online UPS",
          "Unity Power Factor",
          "0 ms Transfer Time",
          "SNMP & Smart BMS Ready",
        ],
        sectionEyebrow: "BPE (BEST POWER EQUIPMENTS) PORTFOLIO",
        sectionTitle: "Explore BPE Power Systems",
        sectionSubtitle:
          "Dedicated BPE Online UPS and power backup hardware catalogue. Live-synced with our inventory and Admin Panel.",
        filterTabs: [
          { id: "all", label: "All BPE Products" },
          { id: "1-phase", label: "1-Phase" },
          { id: "3-phase", label: "3-Phase" },
        ],
        inquiryType: "BPE_PRODUCT",
        inquiryHeading: "Request a BPE Power Systems Quote",
        inquirySubheading:
          "Submit your kVA load capacity or critical backup requirements for an official BPE x VLOXIA quotation.",
        turnkeyPoints: [
          {
            title: "Official BPE Strategic Partner",
            desc: "Genuine BPE power electronics with OEM warranty and factory spares support.",
          },
          {
            title: "Site Audit & Load Sizing",
            desc: "Complete electrical harmonic analysis, load balancing, and battery bank sizing.",
          },
          {
            title: "Pan-India EPC & 24×7 AMC",
            desc: "Dedicated field engineers for commissioning, preventive maintenance, and 24×7 uptime.",
          },
        ],
      }}
    />
  );
}
