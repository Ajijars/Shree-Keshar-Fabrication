/**
 * @file src/data/siteData.js
 * @description Static, language-agnostic core business configuration.
 * Stores constant values such as:
 * - Contact information (direct phone number, WhatsApp link, email, physical workshop address, Google Maps link)
 * - Workshop proprietors / owners contact and headshot image paths
 * - Social media links (Facebook, Instagram, YouTube)
 * - Local fallback image assets and gallery photo path arrays
 *
 * (Note: Translatable strings and bilingual copy reside in `src/i18n/translations/`).
 */

export const siteData = {

  contact: {
    phone: "+91 96993 71940",
    whatsapp: "919699371940",
    email: "shreekesharfabrication@gmail.com",
    address: "Near Pravara madhyamik vidyalaya, Kolhar khurd (Nagar-Manmad highway), Tal: Rahuri, Dist: Ahilyanagar, Maharashtra",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Shree+Keshar+Fabrication+Works+Kolhar+khurd+Rahuri+Ahilyanagar",
  },

  owners: {
    prabhakar: {
      phone: "+91 96993 71940",
      image: "/images/owner-prabhakar.jpg",
    },
    harsh: {
      phone: "+91 96993 71940",
      image: "/images/owner-harsh.jpg",
    },
  },

  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },

  images: {
    hero: "/images/hero.jpg",
    logo: "/images/logo.png",
    shop: "/images/gallery/rath-7.jpg",
    about: "/images/gallery/rath-8.jpg",
    gallery: [
      "/images/gallery/rath-1.jpg",
      "/images/gallery/rath-2.jpg",
      "/images/gallery/rath-3.jpg",
      "/images/gallery/rath-4.jpg",
      "/images/gallery/rath-5.jpg",
      "/images/gallery/rath-6.jpg",
      "/images/gallery/rath-7.jpg",
      "/images/gallery/rath-8.jpg",
      "/images/gallery/rath-9.jpg",
      "/images/gallery/rath-10.jpg",
      "/images/gallery/rath-11.jpg",
      "/images/gallery/rath-12.jpg",
      "/images/gallery/rath-13.jpg",
      "/images/gallery/rath-14.jpg",
      "/images/gallery/rath-15.jpg",
      "/images/gallery/rath-16.jpg",
    ],
    devotional: "/images/hero.jpg",
  },

  ownerKeys: ["prabhakar", "harsh"],
}
