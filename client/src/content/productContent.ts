import type { Product, ProductCategory } from "../types/product";

export type ProductContent = {
  introduction: string;
  highlights: string[];
  construction: string;
  fit: string;
  care: string;
};

export type ProductReviewSummary = {
  rating: number;
  reviewCount: number;
};

const reviewSummaryBySlug: Record<string, ProductReviewSummary> = {
  "vector-runner": { rating: 4.8, reviewCount: 214 },
  "axis-runner": { rating: 4.7, reviewCount: 168 },
  "terrain-low": { rating: 4.6, reviewCount: 98 },
  "relay-sneaker": { rating: 4.7, reviewCount: 76 },
  "transit-hoodie": { rating: 4.9, reviewCount: 126 },
  "core-overshirt": { rating: 4.7, reviewCount: 64 },
  "form-tee": { rating: 4.8, reviewCount: 112 },
  "field-shell": { rating: 4.8, reviewCount: 57 },
  "studio-crew": { rating: 4.7, reviewCount: 83 },
  "layer-long-sleeve": { rating: 4.6, reviewCount: 49 },
  "north-track-pant": { rating: 4.8, reviewCount: 71 },
  "technical-vest": { rating: 4.7, reviewCount: 38 },
  "utility-crossbody": { rating: 4.9, reviewCount: 91 },
  "ridge-cap": { rating: 4.7, reviewCount: 55 },
  "transit-beanie": { rating: 4.8, reviewCount: 69 },
  "frame-tote": { rating: 4.9, reviewCount: 87 },
};

const contentBySlug: Record<string, ProductContent> = {
  "vector-runner": {
    introduction:
      "A responsive everyday runner designed to move easily between commutes, long city days and off-duty wear.",
    highlights: [
      "Breathable engineered-knit upper",
      "Structured heel and midfoot support",
      "Cushioned sole with everyday traction",
    ],
    construction:
      "Engineered textile upper with supportive synthetic overlays, a padded collar and a lightweight rubber outsole.",
    fit: "True to size with a close, supportive feel. Choose your usual EU size.",
    care: "Brush away dry dirt, then spot clean with a damp cloth and mild soap. Air dry away from direct heat.",
  },
  "axis-runner": {
    introduction:
      "A layered technical sneaker balancing soft underfoot comfort with a stable silhouette for daily movement.",
    highlights: [
      "Breathable mesh construction",
      "Stabilising layered side panels",
      "Soft foam cushioning underfoot",
    ],
    construction:
      "Open mesh and synthetic panels are combined with a padded tongue, reinforced heel and durable rubber contact points.",
    fit: "True to size with comfortable room through the forefoot.",
    care: "Wipe clean by hand. Remove the laces before cleaning and allow the shoes to dry naturally.",
  },
  "terrain-low": {
    introduction:
      "A low-profile trail shoe built for wet pavements, uneven routes and dependable everyday grip.",
    highlights: [
      "Hard-wearing ripstop textile upper",
      "Reinforced toe and supportive overlays",
      "Lugged outsole for confident traction",
    ],
    construction:
      "Technical textile, abrasion-resistant synthetic overlays and a grippy rubber outsole with a cushioned footbed.",
    fit: "True to size. The structured upper feels secure through the midfoot.",
    care: "Remove surface mud with a soft brush. Spot clean with cool water and air dry completely before wear.",
  },
  "relay-sneaker": {
    introduction:
      "A clean everyday sneaker with a light step, quiet detailing and an easy shape for repeat wear.",
    highlights: [
      "Streamlined low-top profile",
      "Padded collar for everyday comfort",
      "Flexible, lightweight sole",
    ],
    construction:
      "Smooth synthetic and textile upper with a soft lining, cushioned insole and flexible rubber outsole.",
    fit: "True to size with a regular-width fit.",
    care: "Spot clean gently with a soft damp cloth. Do not machine wash or tumble dry.",
  },
  "transit-hoodie": {
    introduction:
      "A substantial everyday layer cut with relaxed proportions and a clean, structured drape.",
    highlights: [
      "Soft brushed cotton-blend fleece",
      "Relaxed unisex silhouette",
      "Ribbed cuffs and hem for shape retention",
    ],
    construction:
      "Heavyweight cotton-blend fleece with a double-layer hood, kangaroo pocket and reinforced seam finishing.",
    fit: "Relaxed fit. Take your usual size for an oversized silhouette or size down for a closer fit.",
    care: "Machine wash at 30°C with similar colours. Wash inside out and reshape while damp.",
  },
  "core-overshirt": {
    introduction:
      "A versatile midweight overshirt designed to work as a top layer or beneath outerwear.",
    highlights: [
      "Dense cotton-blend twill",
      "Roomy patch pockets",
      "Built for year-round layering",
    ],
    construction:
      "Durable woven twill with a pointed collar, button front, patch pockets and a clean straight hem.",
    fit: "Relaxed fit with room through the body and sleeves for layering.",
    care: "Machine wash at 30°C on a gentle cycle. Close fastenings before washing and hang dry.",
  },
  "form-tee": {
    introduction:
      "A refined wardrobe T-shirt with a dense hand feel, balanced proportions and a crisp neckline.",
    highlights: [
      "Heavyweight cotton jersey",
      "Structured ribbed neckline",
      "Clean, slightly boxy shape",
    ],
    construction:
      "Dense cotton jersey with a rib-bound crew neck, reinforced shoulders and twin-needle hems.",
    fit: "Slightly boxy, regular-length fit. Choose your usual size.",
    care: "Machine wash at 30°C inside out. Do not bleach; reshape and air dry.",
  },
  "field-shell": {
    introduction:
      "A lightweight technical shell for changeable days, designed to layer without unnecessary bulk.",
    highlights: [
      "Lightweight technical woven fabric",
      "Adjustable coverage at hood and hem",
      "Practical zipped storage",
    ],
    construction:
      "Densely woven technical fabric with a mesh lining, covered zip closure and adjustable finishing details.",
    fit: "Relaxed outerwear fit with space for a sweatshirt or knit underneath.",
    care: "Machine wash cold on a gentle cycle with fastenings closed. Do not use fabric softener; hang dry.",
  },
  "studio-crew": {
    introduction:
      "A clean crew-neck sweatshirt with soft structure and enough weight for daily, year-round use.",
    highlights: [
      "Brushed cotton-blend fleece",
      "Reinforced ribbed trims",
      "Minimal everyday silhouette",
    ],
    construction:
      "Midweight fleece with a ribbed neckline, cuffs and hem, finished with reinforced shoulder seams.",
    fit: "Relaxed fit with a straight body and dropped shoulder.",
    care: "Machine wash at 30°C with similar colours. Wash inside out and air dry.",
  },
  "layer-long-sleeve": {
    introduction:
      "A soft jersey base layer with a straightforward shape that works alone or under heavier pieces.",
    highlights: [
      "Soft breathable cotton jersey",
      "Easy layering weight",
      "Durable bound neckline",
    ],
    construction:
      "Smooth cotton jersey with a ribbed crew neck, long sleeves and clean twin-needle hems.",
    fit: "Regular fit. Choose your usual size for an easy, close-to-body layer.",
    care: "Machine wash at 30°C. Wash dark colours separately and air dry.",
  },
  "north-track-pant": {
    introduction:
      "A streamlined technical trouser combining movement, utility and a controlled tapered shape.",
    highlights: [
      "Lightweight technical woven fabric",
      "Comfortable elasticated waist",
      "Tapered leg with practical pockets",
    ],
    construction:
      "Durable technical weave with an adjustable waistband, secure pockets and articulated leg seams.",
    fit: "Relaxed through the seat and thigh, tapering towards the ankle.",
    care: "Machine wash cold with similar colours. Close all zips and avoid fabric softener.",
  },
  "technical-vest": {
    introduction:
      "A functional layering vest that adds storage and structure while keeping movement unrestricted.",
    highlights: [
      "Lightweight technical construction",
      "Multiple secure utility pockets",
      "Adjustable fit for flexible layering",
    ],
    construction:
      "Hard-wearing technical fabric with mesh-backed panels, zip closure and adjustable side details.",
    fit: "Regular fit designed to layer over tees, shirts and lightweight knitwear.",
    care: "Wipe clean or machine wash cold on a gentle cycle. Hang dry and do not iron trims.",
  },
  "utility-crossbody": {
    introduction:
      "A compact hands-free bag that keeps daily essentials organised and easy to reach.",
    highlights: [
      "Adjustable crossbody strap",
      "Secure zipped compartments",
      "Durable everyday construction",
    ],
    construction:
      "Technical woven shell with a lined interior, reinforced strap anchors and smooth zip closures.",
    fit: "Adjustable strap supports crossbody or shoulder wear.",
    care: "Wipe clean with a damp cloth. Do not machine wash or expose to direct heat.",
  },
  "ridge-cap": {
    introduction:
      "A low-profile everyday cap with a curved peak and a clean, adaptable finish.",
    highlights: [
      "Durable cotton-blend twill",
      "Adjustable back closure",
      "Breathable embroidered eyelets",
    ],
    construction:
      "Structured twill crown with a curved peak, tonal stitching and an adjustable metal closure.",
    fit: "One size with an adjustable back strap.",
    care: "Spot clean by hand and air dry. Do not machine wash.",
  },
  "transit-beanie": {
    introduction:
      "A warm rib-knit beanie with a soft hand feel and a flexible fold-over cuff.",
    highlights: [
      "Soft insulating rib knit",
      "Flexible fold-over cuff",
      "Comfortable unisex fit",
    ],
    construction:
      "Dense, soft-touch knit with a fully fashioned crown and adjustable turn-up cuff.",
    fit: "One size with natural stretch for a close, comfortable fit.",
    care: "Hand wash cold, reshape while damp and dry flat.",
  },
  "frame-tote": {
    introduction:
      "A generous everyday tote with enough structure for commuting, errands and daily carry.",
    highlights: [
      "Spacious main compartment",
      "Reinforced shoulder handles",
      "Internal pocket for smaller essentials",
    ],
    construction:
      "Heavyweight woven canvas with reinforced handles, bound interior seams and an internal slip pocket.",
    fit: "Designed for shoulder or hand carry with a roomy everyday capacity.",
    care: "Spot clean with mild soap and cool water. Allow to air dry fully before storing.",
  },
};

const fallbackByCategory: Record<ProductCategory, ProductContent> = {
  Sneakers: {
    introduction:
      "Technical everyday footwear designed around comfort, movement and a considered silhouette.",
    highlights: [
      "Supportive everyday construction",
      "Cushioned underfoot comfort",
      "Durable traction outsole",
    ],
    construction:
      "A considered mix of textile and synthetic materials, finished with a cushioned footbed and durable outsole.",
    fit: "True to size. Choose your usual EU footwear size.",
    care: "Spot clean by hand with a soft damp cloth and allow to air dry naturally.",
  },
  Clothing: {
    introduction:
      "An adaptable wardrobe piece designed for repeat wear, easy layering and everyday movement.",
    highlights: [
      "Comfortable everyday fabric",
      "Considered unisex proportions",
      "Durable finishing throughout",
    ],
    construction:
      "Carefully selected fabric with reinforced seams and clean, durable finishing.",
    fit: "Designed with easy unisex proportions. Choose your usual size unless noted otherwise.",
    care: "Follow the care label and wash with similar colours using a gentle cycle.",
  },
  Accessories: {
    introduction:
      "A practical everyday accessory built with quiet detailing and durable materials.",
    highlights: [
      "Purposeful everyday design",
      "Durable material selection",
      "Minimal NØRTH detailing",
    ],
    construction:
      "Hard-wearing materials and reinforced finishing selected for regular use.",
    fit: "Designed for flexible everyday use.",
    care: "Spot clean gently and store in a clean, dry place.",
  },
};

export const getProductContent = (product: Product) =>
  contentBySlug[product.slug] ?? fallbackByCategory[product.category];

export const getProductReviewSummary = (product: Product) =>
  reviewSummaryBySlug[product.slug] ?? { rating: 4.7, reviewCount: 24 };
