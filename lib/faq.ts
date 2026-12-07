import type { FaqItem } from "@/components/FaqList";
import { site } from "@/lib/site";

export const homeFaqs: FaqItem[] = [
  {
    question: "What does PanPan Auto sell, and is it the official factory?",
    answer:
      "PanPan Auto (panpanauto.com) is a multi-brand authorized dealer and distributor of auto film and selected parts. The assortment includes ISF, NKODA, and NANOLINK, with ISF as the featured paint-protection brand alongside window tint. We are not the ISF, NKODA, or NANOLINK factory website. Factory capacity, patents, and global policy belong to the brand owners, while exact specifications, MOQ, lead time, and warranty terms are confirmed in writing per quote.",
  },
  {
    question: "How do I get a wholesale price or a sample?",
    answer:
      "Use the contact form and include your company name, role, country or region, the series you want, and an estimated volume. Wholesale pricing tiers, sample availability, sample fees, and freight terms are confirmed directly in our quote reply. Read the wholesale page for the policy outline first.",
  },
  {
    question: "What should a shop or dealer do next?",
    answer:
      "Review the PPF, window-tint, and authorized brand pages, then submit an inquiry. If you are inquiring about regional distribution, also read the dealer application outline so we can review territory coverage and support options together.",
  },
];

export const contactFaqs: FaqItem[] = [
  {
    question: "What is the MOQ?",
    answer:
      "Minimum order quantities differ by brand and category — clear PPF, color PPF, matte PPF, and window tint. Include your first-order rolls or estimated monthly volume in the form and we will reply with the MOQ and tier that apply to that category.",
  },
  {
    question: "Can I request a sample first, and what does it cost?",
    answer:
      "Yes. Select Samples on the form, or open the contact page with the sample intent. Sample availability, sample charges, freight responsibility, and whether a sample fee can be credited toward a bulk order are confirmed in our reply.",
  },
  {
    question: "How do you ship, and how long does it take?",
    answer:
      "Supported shipping lanes, Incoterms, and current lead times depend on the ordered series and destination. Include your destination country, city, and target timing in the inquiry so we can quote realistic options for your route.",
  },
  {
    question: "How soon will someone reply?",
    answer:
      `Our wholesale team reviews inquiries in order of receipt and replies by email or phone. For urgent requests, call or message us on WhatsApp at ${site.phoneDisplay} or email ${site.email} with your company name.`,
  },
];
