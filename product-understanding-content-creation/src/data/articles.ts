export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
};

export const articles: Article[] = [
  {
    slug: "understand-product-before-creating-content",
    category: "Product Understanding",
    title: "How to Understand a Product Before Creating Content",
    excerpt: "Why product understanding should come before writing the first draft.",
    sections: [
      { heading: "Start with what you know", body: "Collect the information already available: product names, feature lists, documents, demonstrations and notes from product teams. The goal is to establish a reliable starting point, not to assume that the first brief tells the whole story." },
      { heading: "Identify what is missing", body: "Separate confirmed information from assumptions and open questions. This makes it easier to see what needs clarification and who can provide it." },
      { heading: "Build understanding before writing", body: "Connect the product's capabilities with its users, workflows and context. Once the underlying meaning is clear, choose the message and content format that best serve the audience." }
    ]
  },
  {
    slug: "questions-to-ask-product-owners",
    category: "Technical Information",
    title: "What Should Marketers Ask Product Owners?",
    excerpt: "A practical way to prepare better questions when product information is incomplete.",
    sections: [
      { heading: "Ask about the purpose", body: "Ask what the capability is designed to do and which user or business workflow it supports." },
      { heading: "Understand the process", body: "Clarify the steps, inputs, outputs, conditions and roles involved. These details help prevent inaccurate explanations." },
      { heading: "Clarify limitations", body: "Ask what the feature does not do, which conditions apply and where the documented behavior may differ by configuration." }
    ]
  },
  {
    slug: "feature-function-business-value",
    category: "Marketing Strategy",
    title: "Feature vs Function vs Business Value",
    excerpt: "Understand three ideas that are often used interchangeably but mean different things.",
    sections: [
      { heading: "Feature", body: "A feature is a capability or characteristic that a product offers." },
      { heading: "Function", body: "A function describes what that capability does or how a process works." },
      { heading: "Business value", body: "Business value describes why the capability may matter to a user or organization in a specific context. It should be grounded in evidence, not assumed." }
    ]
  },
  {
    slug: "turn-technical-information-into-marketing-content",
    category: "Content Creation",
    title: "How to Turn Technical Information into Marketing Content",
    excerpt: "A structured path from technical notes to useful audience-focused content.",
    sections: [
      { heading: "Organize the information", body: "Group information into product capabilities, workflows, user roles, inputs, outputs and limitations." },
      { heading: "Find the audience context", body: "Understand who uses the product, what they are trying to accomplish and what questions they need answered." },
      { heading: "Develop the message", body: "Choose one clear audience-relevant point, support it with accurate product information and adapt it to the appropriate content format." }
    ]
  },
  {
    slug: "why-product-knowledge-matters",
    category: "SaaS & Technology Marketing",
    title: "Why Product Knowledge Matters in Content Marketing",
    excerpt: "How a stronger understanding supports accuracy, relevance and consistency.",
    sections: [
      { heading: "Accuracy", body: "Product knowledge reduces the risk of describing capabilities incorrectly or promising outcomes that the product cannot guarantee." },
      { heading: "Relevance", body: "Understanding the usage context helps marketers select topics and examples that matter to the intended audience." },
      { heading: "Consistency", body: "A shared source of verified product information helps teams communicate more consistently across channels." }
    ]
  }
];
