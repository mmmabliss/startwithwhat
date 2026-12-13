export const site = {
  name: "Product Understanding & Content Creation",
  shortName: "Product Understanding",
  description:
    "Practical frameworks and workbooks that help marketers understand products, organize technical information and create meaningful marketing content.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
};

export const navigation = [
  { href: "/", en: "Home", th: "หน้าหลัก" },
  { href: "/products", en: "Products", th: "สินค้า" },
  { href: "/resources", en: "Free Resources", th: "แหล่งเรียนรู้ฟรี" },
  { href: "/knowledge", en: "Knowledge", th: "บทความ" },
  { href: "/about", en: "About", th: "เกี่ยวกับเรา" },
  { href: "/contact", en: "Contact", th: "ติดต่อ" }
];
