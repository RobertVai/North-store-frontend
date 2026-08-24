export type InfoPageTable = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export type InfoPageSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
  table?: InfoPageTable;
  link?: {
    label: string;
    href: string;
  };
};

export type InfoPageContent = {
  eyebrow: string;
  title: string;
  introduction: string;
  updated?: string;
  sections: InfoPageSection[];
};

export const infoPageContent: Record<string, InfoPageContent> = {
  "/delivery": {
    eyebrow: "Help / Shipping",
    title: "Delivery",
    introduction:
      "Clear delivery pricing, careful order preparation and tracking from dispatch to your door.",
    sections: [
      {
        title: "Delivery options",
        paragraphs: [
          "Standard EU delivery costs €9.90. Delivery is complimentary when the merchandise subtotal reaches €150 or more.",
          "The final shipping charge is calculated by NØRTH at checkout and is included in the order total shown before the demo order is placed.",
        ],
        table: {
          caption: "EU delivery rates",
          headers: ["Order value", "Delivery", "Estimated transit"],
          rows: [
            ["Below €150", "€9.90", "2–5 working days"],
            ["€150 and above", "Complimentary", "2–5 working days"],
          ],
        },
      },
      {
        title: "Preparing your order",
        paragraphs: [
          "Orders are prepared on working days. Once dispatched, the carrier tracking reference would normally be sent to the contact email supplied at checkout.",
          "Delivery estimates begin after dispatch and may take longer during public holidays or periods of unusually high demand.",
        ],
      },
      {
        title: "Address accuracy",
        paragraphs: [
          "Check the recipient name, street, postal code, city and country before submitting an order. The saved order snapshot uses exactly the delivery details entered at checkout.",
          "This portfolio checkout is a demonstration and does not arrange a real shipment or collect a real payment.",
        ],
      },
    ],
  },
  "/returns": {
    eyebrow: "Help / Aftercare",
    title: "Returns",
    introduction:
      "A straightforward 30-day return window for items that are unworn, clean and in their original condition.",
    sections: [
      {
        title: "Return eligibility",
        paragraphs: [
          "A return may be requested within 30 days of delivery. Products should be unworn, unwashed and returned with their original packaging and product tags.",
        ],
        items: [
          "Try footwear on a clean, soft surface to protect the outsole.",
          "Keep hygiene-sensitive accessories sealed until you decide to keep them.",
          "Items marked as final sale would be identified before checkout.",
        ],
      },
      {
        title: "Starting a return",
        paragraphs: [
          "Contact customer care with the order number and the item you wish to return. Return instructions and the appropriate destination would then be confirmed by email.",
          "Do not send a parcel before receiving return instructions, as this can delay identification and processing.",
        ],
      },
      {
        title: "Inspection and refunds",
        paragraphs: [
          "Returned products would be inspected before a refund is approved. Original delivery costs are not normally refundable unless the item arrived faulty or incorrect.",
          "NØRTH currently uses a demo checkout: no payment is taken, so portfolio orders do not generate real refunds.",
        ],
      },
    ],
  },
  "/size-guide": {
    eyebrow: "Help / Fit",
    title: "Size guide",
    introduction:
      "Use body or foot measurements rather than another brand’s label for the most reliable fit.",
    sections: [
      {
        title: "Footwear",
        paragraphs: [
          "Stand on a sheet of paper with your heel against a wall, mark the longest toe and measure both feet. Use the longer measurement and allow normal sock room.",
        ],
        table: {
          caption: "Footwear size conversion",
          headers: ["EU", "UK", "US", "Foot length"],
          rows: [
            ["40", "6.5", "7.5", "25.3 cm"],
            ["41", "7", "8", "26.0 cm"],
            ["42", "8", "9", "26.7 cm"],
            ["43", "9", "10", "27.3 cm"],
            ["44", "9.5", "10.5", "28.0 cm"],
            ["45", "10.5", "11.5", "28.7 cm"],
          ],
        },
      },
      {
        title: "Clothing",
        paragraphs: [
          "Measure around the fullest part of the chest and keep the tape level. Product pages note whether an item is regular, relaxed or oversized.",
        ],
        table: {
          caption: "Body measurements",
          headers: ["Size", "Chest", "Waist", "Hip"],
          rows: [
            ["XS", "84–89 cm", "69–74 cm", "86–91 cm"],
            ["S", "90–95 cm", "75–80 cm", "92–97 cm"],
            ["M", "96–101 cm", "81–86 cm", "98–103 cm"],
            ["L", "102–107 cm", "87–92 cm", "104–109 cm"],
            ["XL", "108–114 cm", "93–99 cm", "110–116 cm"],
          ],
        },
      },
      {
        title: "Between sizes",
        paragraphs: [
          "Choose the smaller size for a closer silhouette or the larger size for more ease and layering room. Individual product fit notes take priority over the general chart.",
        ],
      },
    ],
  },
  "/contact": {
    eyebrow: "Help / Customer care",
    title: "Contact",
    introduction:
      "Questions about sizing, product care or a demo order are welcome. Include enough detail for a useful first reply.",
    sections: [
      {
        title: "Customer care",
        paragraphs: [
          "Support hours are Monday to Friday, 09:00–17:00 EET, excluding Lithuanian public holidays. Replies would normally be sent within two working days.",
          "This is a portfolio storefront, so the contact address below is an illustrative project address rather than a monitored retail inbox.",
        ],
        link: {
          label: "support@north.example",
          href: "mailto:support@north.example",
        },
      },
      {
        title: "Order enquiries",
        paragraphs: [
          "For order help, include the order number shown in Account → Orders. Never send a password, full payment card number or other sensitive authentication information by email.",
        ],
      },
      {
        title: "Product guidance",
        paragraphs: [
          "Include the product name, preferred colour and usual size when asking for fit advice. The product page and size guide contain the fastest answers for most sizing and care questions.",
        ],
      },
    ],
  },
  "/privacy": {
    eyebrow: "Legal / Data",
    title: "Privacy",
    introduction:
      "This policy explains the personal information used by the NØRTH portfolio store and why it is needed.",
    updated: "Last updated 24 August 2026",
    sections: [
      {
        title: "Information collected",
        paragraphs: [
          "When an account is created, NØRTH stores the supplied name, email address and a securely hashed password. Demo orders also store contact details, a delivery-address snapshot, selected products and order totals.",
          "Cart and wishlist selections are stored locally in the browser so they remain available to guests after a refresh.",
        ],
      },
      {
        title: "How information is used",
        items: [
          "Authenticate an account and keep access to protected pages secure.",
          "Create, display and associate demo orders with the correct user.",
          "Maintain guest cart and wishlist preferences on the same device.",
          "Protect the service, diagnose errors and improve the storefront.",
        ],
      },
      {
        title: "Storage and sharing",
        paragraphs: [
          "Application records are stored in PostgreSQL and accessed through the NØRTH server. Personal data is not sold. A production retailer would share only the necessary details with hosting, delivery or payment partners under appropriate safeguards.",
          "This demo does not process live card payments and does not provide information to advertising networks.",
        ],
      },
      {
        title: "Your choices",
        paragraphs: [
          "You may ask to access, correct or delete personal information. Local cart and wishlist data can also be removed through browser storage controls. Legal rights depend on the jurisdiction in which a production service operates.",
        ],
      },
    ],
  },
  "/terms": {
    eyebrow: "Legal / Store",
    title: "Terms",
    introduction:
      "These terms describe the intended use of the NØRTH demonstration storefront and its catalog and ordering features.",
    updated: "Last updated 24 August 2026",
    sections: [
      {
        title: "Demonstration service",
        paragraphs: [
          "NØRTH is a portfolio e-commerce project. Products, availability, prices, delivery estimates and customer-care details are presented for demonstration and do not constitute a live retail offer.",
          "Submitting checkout creates a demo order record. It does not charge a payment method, dispatch goods or create a binding sales contract.",
        ],
      },
      {
        title: "Accounts",
        paragraphs: [
          "You are responsible for providing accurate account information and keeping credentials confidential. Protected account and order pages may only be used through your own authenticated session.",
        ],
      },
      {
        title: "Catalog and availability",
        paragraphs: [
          "The server validates current product variants, prices and stock when an order is submitted. A product appearing in the cart is not reserved, and an order may be rejected if the selected variant is no longer available.",
        ],
      },
      {
        title: "Acceptable use",
        items: [
          "Do not attempt to access another user’s account or order information.",
          "Do not interfere with, overload or probe the service without permission.",
          "Do not use automated means to submit abusive or misleading data.",
        ],
      },
      {
        title: "Intellectual property and liability",
        paragraphs: [
          "The NØRTH name, interface and project content are presented as part of the portfolio work. The demonstration is provided as available, without guarantees suitable for a production retail service.",
        ],
      },
    ],
  },
  "/cookies": {
    eyebrow: "Legal / Browser storage",
    title: "Cookies",
    introduction:
      "NØRTH uses essential session storage and local browser storage to make authentication, carts and wishlists work.",
    updated: "Last updated 24 August 2026",
    sections: [
      {
        title: "Essential authentication cookie",
        paragraphs: [
          "After login, the server sets an HttpOnly authentication cookie. JavaScript in the browser cannot read this cookie; the browser sends it with appropriate requests so the server can identify the signed-in user.",
          "Logging out clears the authentication session. Blocking essential cookies prevents account, checkout and order features from working correctly.",
        ],
      },
      {
        title: "Local storage",
        paragraphs: [
          "Cart and wishlist contents are stored in localStorage, which is browser storage rather than a cookie. This lets guests keep their selections after a refresh without creating an account.",
          "You can remove this information through browser site-data controls. Clearing it also clears the saved guest cart and wishlist on that browser.",
        ],
      },
      {
        title: "Analytics and advertising",
        paragraphs: [
          "The current portfolio implementation does not set analytics or advertising cookies. If those tools are introduced later, this notice and any consent controls should be updated before they are enabled.",
        ],
      },
    ],
  },
};
