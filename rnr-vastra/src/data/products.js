const baseProducts = [
  { id: 1, name: "Lavender Silk-blend Anarkali KURTHA set", category: "Kurtis", price: 799, image: "/images/KURTHIS/KURTHI1.jpeg" },
  { id: 2, name: "Floral printed Straight KURTHA set", category: "Kurtis", price: 799, image: "/images/KURTHIS/KURTHI2.jpeg" },
  { id: 3, name: "Flored-printed square neck short KURTHA", category: "Kurtis", price: 349, image: "/images/KURTHIS/KURTHI3.jpeg" },
  { id: 4, name: "full-sleeve Anarkali-style KURTHA set", category: "Kurtis", price: 799, image: "/images/KURTHIS/KURTHI4.jpeg" },
  { id: 5, name: "Varanga Blue Cotton printed short KURTHI", category: "Kurtis", price: 399, image: "/images/KURTHIS/KURTHI5.jpeg" },
  { id: 6, name: "Floral-print short KURTHI", category: "Kurtis", price: 499, image: "/images/KURTHIS/KURTHI6.jpeg" },
  { id: 7, name: "Square Neck pure cotton KURTHI", category: "Kurtis", price: 399, image: "/images/KURTHIS/KURTHI7.jpeg" },
  { id: 8, name: "Blac full-sleeve printed KURTHI", category: "Kurtis", price: 459, image: "/images/KURTHIS/KURTHI8.jpeg" },
  { id: 9, name: "floral printed co-ord set", category: "Kurtis", price: 799, image: "/images/KURTHIS/KURTHI9.jpeg" },
  { id: 10, name: "Embroided co-ord set", category: "Kurtis", price: 749, image: "/images/KURTHIS/KURTHI10.jpeg" },

  { id: 11, name: "Ruby floral thread embroided Saree", category: "Sarees", price: 2999, image: "/images/SAREE/SAREE1.jpeg" },
  { id: 12, name: "printed Banarasi Silk Saree", category: "Sarees", price: 899, image: "/images/SAREE/SAREE2.jpeg" },
  { id: 13, name: "Cream and Gold tissue Saree", category: "Sarees", price: 1899, image: "/images/SAREE/SAREE3.jpeg" },
  { id: 14, name: "crepe silk cream Saree", category: "Sarees", price: 2599, image: "/images/SAREE/SAREE4.jpeg" },
  { id: 15, name: "Embroidered pure Georgette Designer Saree", category: "Sarees", price: 9999, image: "/images/SAREE/SAREE5.jpeg" },
  { id: 16, name: "Rani Pink embellished  Saree", category: "Sarees", price: 15099, image: "/images/SAREE/SAREE6.jpeg" },
  { id: 17, name: "Indo-western embroidered Saree", category: "Sarees", price: 3499, image: "/images/SAREE/SAREE7.jpeg" },
  { id: 18, name: "Embellished Heavy work Saree", category: "Sarees", price: 4999, image: "/images/SAREE/SAREE8.jpeg" },
  { id: 19, name: "Kanjivaram silk Saree", category: "Sarees", price: 1899, image: "/images/SAREE/SAREE9.jpeg" },
  { id: 20, name: " Cotton Saree", category: "Sarees", price: 999, image: "/images/SAREE/SAREE10.jpeg" },

  { id: 21, name: "Kids co-ord set with denim", category: "Kids", price: 999, image: "/images/KIDS/KID1.jpeg" },
  { id: 22, name: "ivory textured A-line dress", category: "Kids", price: 1499, image: "/images/KIDS/KID2.jpeg" },
  { id: 23, name: "Girl top with skirt", category: "Kids", price: 1999, image: "/images/KIDS/KID3.jpeg" },
  { id: 24, name: "Denim jacket and pant", category: "Kids", price: 1599, image: "/images/KIDS/KID4.jpeg" },
  { id: 25, name: "Denim jacket and pant", category: "Kids", price: 1299, image: "/images/KIDS/KID5.jpeg" },
  { id: 26, name: "Denim frock", category: "Kids", price: 1499, image: "/images/KIDS/KID6.jpeg" },
  { id: 27, name: "Panjama night Set", category: "Kids", price: 1699, image: "/images/KIDS/KID7.jpeg" },
  { id: 28, name: "Panjama set", category: "Kids", price: 999, image: "/images/KIDS/KID8.jpeg" },
  { id: 29, name: "Girls Fancy Frocks", category: "Kids", price: 3399, image: "/images/KIDS/KID9.jpeg" },
  { id: 30, name: "plain blazer and pant", category: "Kids", price: 2799, image: "/images/KIDS/KID10.jpeg" },

  { id: 31, name: "Chaniya Choli", category: "Ethnic Wear", price: 15999, image: "/images/ETHNIC WEAR/ETHNIC WEAR1.jpeg" },
  { id: 32, name: "Indo-western jacket set", category: "Ethnic Wear", price: 3499, image: "/images/ETHNIC WEAR/ETHNIC WEAR2.jpeg" },
  { id: 33, name: "Sharara Kurta Set", category: "Ethnic Wear", price: 1299, image: "/images/ETHNIC WEAR/ETHNIC WEAR3.jpeg" },
  { id: 34, name: "Sharara Suit", category: "Ethnic Wear", price: 1799, image: "/images/ETHNIC WEAR/ETHNIC WEAR4.jpeg" },
  { id: 35, name: "South indian half saree", category: "Ethnic Wear", price: 1499, image: "/images/ETHNIC WEAR/ETHNIC WEAR5.jpeg" },
  { id: 36, name: "pink south indian half saree", category: "Ethnic Wear", price: 2699, image: "/images/ETHNIC WEAR/ETHNIC WEAR6.jpeg" },
  { id: 37, name: "Embroided anarkali kurta Set", category: "Ethnic Wear", price: 2499, image: "/images/ETHNIC WEAR/ETHNIC WEAR7.jpeg" },
  { id: 38, name: "Anarkali kurta Set", category: "Ethnic Wear", price: 999, image: "/images/ETHNIC WEAR/ETHNIC WEAR8.jpeg" },
  { id: 39, name: "Gold foil mirror work skirt Set", category: "Ethnic Wear", price: 2299, image: "/images/ETHNIC WEAR/ETHNIC WEAR9.jpeg" },
  { id: 40, name: "Indo Western Set", category: "Ethnic Wear", price: 2899, image: "/images/ETHNIC WEAR/ETHNIC WEAR10.jpeg" },

  { id: 41, name: "Black longline ethnic wear", category: "Men", price: 1499, image: "/images/MEN/MEN1.jpeg" },
  { id: 42, name: "Western Tailored suit", category: "Men", price: 1999, image: "/images/MEN/MEN2.jpeg" },
  { id: 43, name: "Full-sleeve collared Casual Shirt", category: "Men", price: 799, image: "/images/MEN/MEN3.jpeg" },
  { id: 44, name: "Formal Blazer", category: "Men", price: 4499, image: "/images/MEN/MEN4.jpeg" },
  { id: 45, name: "Pink collared t-shirt", category: "Men", price: 699, image: "/images/MEN/MEN5.jpeg" },
  { id: 46, name: "light red collar t-shirt", category: "Men", price: 1299, image: "/images/MEN/MEN6.jpeg" },
  { id: 47, name: "T-shirt and short", category: "Men", price: 999, image: "/images/MEN/MEN7.jpeg" },
  { id: 48, name: "Black short", category: "Men", price: 599, image: "/images/MEN/MEN8.jpeg" },
  { id: 49, name: "Textured sherwani-style Set", category: "Men", price: 3999, image: "/images/MEN/MEN9.jpeg" },
  { id: 50, name: "Party Wear designer Blazer", category: "Men", price: 4999, image: "/images/MEN/MEN10.jpeg" },

  { id: 51, name: "Cotton Night Suit", category: "Women", price: 899, image: "/images/NIGHT WEAR/images1.jpeg" },
  { id: 52, name: "Satin Night suit", category: "Women", price: 899, image: "/images/NIGHT WEAR/images2.jpeg" },
  { id: 53, name: "Korean night Suit", category: "Women", price: 899, image: "/images/NIGHT WEAR/images3.jpeg" },
  { id: 54, name: "Floral women Lingerie Dress", category: "Women", price: 749, image: "/images/NIGHT WEAR/images4.jpeg" },
  { id: 55, name: "Silk Lingerie", category: "Women", price: 499, image: "/images/NIGHT WEAR/images5.jpeg" },
  { id: 56, name: "Satin n8ty", category: "Women", price: 999, image: "/images/NIGHT WEAR/images6.jpeg" },
  { id: 57, name: "maroon Lingerie set", category: "Women", price: 699, image: "/images/NIGHT WEAR/images7.jpeg" },
  { id: 58, name: "Grey Trouser", category: "Women", price: 999, image: "/images/NIGHT WEAR/images8.jpeg" },
  { id: 59, name: "Rust-brown high waisted trouser and suit", category: "Women", price: 1999, image: "/images/NIGHT WEAR/images9.jpeg" },
  { id: 60, name: "Black and beige tracksuit", category: "Women", price: 999, image: "/images/NIGHT WEAR/images10.jpeg" },
];

// New Arrivals: pic1 to pic50 in public/images/New Arrivals (pic15 is .png)
const newArrivals = Array.from({ length: 50 }, (_, i) => ({
  id: 101 + i,
  name: `New Arrival ${i + 1}`,
  category: "New Arrivals",
  price: 799 + (i % 10) * 100,
  image: `/images/New Arrivals/pic${i + 1}.${i + 1 === 15 ? "png" : "jpeg"}`,
}));

const sizesByCategory = {
  Kurtis: ["S", "M", "L", "XL"],
  Sarees: ["Free Size"],
  Kids: ["2-4 Y", "4-6 Y", "6-8 Y", "8-10 Y"],
  "Ethnic Wear": ["S", "M", "L", "XL"],
  Men: ["S", "M", "L", "XL", "XXL"],
  Women: ["S", "M", "L", "XL"],
  "New Arrivals": ["S", "M", "L", "XL"],
};

export const products = [...baseProducts, ...newArrivals].map((p) => {
  // discount between 20% and 60%, different for each product
  const discount = 20 + ((p.id * 7) % 41);
  const mrp = Math.round(p.price / (1 - discount / 100) / 10) * 10;

  return {
    images: [p.image],
    sizes: sizesByCategory[p.category],
    description: `${p.name} from our ${p.category} collection.`,
    mrp,
    discount,
    // ids above 100 = New Arrivals
    isNew: p.id > 100,
    about: [
      `${p.name} from our ${p.category} collection`,
      "Soft and comfortable fabric",
      "Easy to wash and maintain",
    ],
    details: {
      Brand: "RNR Vastra",
      Category: p.category,
      "Country Of Origin": "India",
    },
    ...p,
  };
});