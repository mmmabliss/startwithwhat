export type Product = {
  slug: string;
  name: string;
  category: string;
  type: string;
  priceLabel: string;
  status: "Available" | "Coming Soon";
  description: string;
  problem: string;
  learn: string[];
  cover: "navy" | "orange" | "light";
};

export const products: Product[] = [
  {
    slug: "product-understanding-content-creation",
    name: "Product Understanding & Content Creation",
    category: "Product Understanding",
    type: "PDF Workbook + Practical Framework",
    priceLabel: "Price to be announced",
    status: "Available",
    description:
      "A practical learning framework for understanding products, discovering missing information, asking better questions and transforming product knowledge into meaningful marketing content.",
    problem:
      "For marketers who receive product names, feature lists or technical notes but still need a clear process to understand what the product does, what information is missing and how to communicate its value.",
    learn: [
      "Start understanding a product from the information you already have",
      "Analyze received information and identify knowledge gaps",
      "Ask focused questions to product owners and technical teams",
      "Distinguish features, functions and business value",
      "Translate product knowledge into clear marketing messages",
      "Develop the understanding into blogs, social posts and video scripts"
    ],
    cover: "navy"
  },
  {
    slug: "technical-information-discovery-workbook",
    name: "Technical Information Discovery Workbook",
    category: "Marketing Framework",
    type: "Digital Workbook",
    priceLabel: "Coming Soon",
    status: "Coming Soon",
    description:
      "A planned workbook concept for organizing product information and discovering the questions needed to understand it.",
    problem: "This product is still being planned. Detailed contents have not been finalized.",
    learn: [],
    cover: "orange"
  },
  {
    slug: "product-to-content-toolkit",
    name: "Product-to-Content Toolkit",
    category: "Content Creation",
    type: "Digital Toolkit",
    priceLabel: "Coming Soon",
    status: "Coming Soon",
    description:
      "A planned toolkit concept for turning product understanding into different forms of marketing content.",
    problem: "This product is still being planned. Detailed contents have not been finalized.",
    learn: [],
    cover: "light"
  }
];
