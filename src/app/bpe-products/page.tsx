import React from "react";
import { Metadata } from "next";
import CategoryProductsShowcase from "@/components/CategoryProductsShowcase";

export const metadata: Metadata = {
  title: "BPE Power Systems & Online UPS Catalogue | VLOXIA Systems",
  description:
    "Explore BPE true double-conversion Online UPS, modular industrial power backup, and power conditioning solutions supplied and supported by VLOXIA Systems.",
};

export default function BpeProductsPage() {
  return (
    <CategoryProductsShowcase
      config={{
        categorySlug: "bpe-power",
        eyebrow: "Home / BPE POWER SYSTEMS",
        heroTitle: "Uninterrupted enterprise power with BPE systems",
        heroSubtitle:
          "True double-conversion Online UPS, modular 3-phase industrial backup systems, and critical power infrastructure for data centers, hospitals, factories, and corporate campuses.",
        ribbonHighlights: [
          "10 kVA – 30 kVA+ Online UPS",
          "Unity Power Factor",
          "0 ms Transfer Time",
          "SNMP & Smart BMS Ready",
        ],
        sectionEyebrow: "BPE POWER HARDWARE PORTFOLIO",
        sectionTitle: "Explore BPE Power Systems",
        sectionSubtitle:
          "Live BPE product catalogue synced directly with our inventory desk. View full technical specs, buy online when enabled, or submit an instant project enquiry.",
        inquiryType: "BPE_PRODUCT",
        inquiryHeading: "Request a BPE Power Systems Quote",
        inquirySubheading:
          "Submit your load requirements, kVA capacity, or backup duration for an official OEM quotation and site assessment.",
        turnkeyPoints: [
          {
            title: "Genuine BPE Hardware & Warranty",
            desc: "Certified OEM power electronics with verified factory warranty and spares support.",
          },
          {
            title: "Site Audit & Load Sizing",
            desc: "Complete electrical harmonic analysis, load balancing, and battery bank sizing.",
          },
          {
            title: "Pan-India Installation & AMC",
            desc: "Dedicated field engineers for commissioning, preventive maintenance, and 24×7 uptime.",
          },
        ],
      }}
    />
  );
}
