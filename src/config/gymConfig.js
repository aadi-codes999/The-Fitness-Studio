/**
 * Centralized Configuration for THE FITNESS STUDIO
 * Edit all links, contact numbers, pricing, and social handles here.
 */

export const gymConfig = {
  brand: {
    name: "THE FITNESS STUDIO",
    shortName: "TFS",
    tagline: "YOUR BODY. YOUR LIMITS. YOUR BATTLE.",
    description:
      "Transform your body. Strengthen your mind. Build the discipline to become the strongest version of yourself.",
    established: "2018",
  },

  contact: {
    phone: "tel:+919876543210",
    phoneDisplay: "+91 98765 43210",
    whatsappNumber: "919876543210",
    email: "info@thefitnessstudio.com",
    address: {
      line1: "4th Floor, Elite Iron Tower",
      line2: "Olympic Boulevard, Fitness Hub",
      city: "Mumbai, Maharashtra - 400053",
      googleMapsUrl: "https://maps.google.com/?q=The+Fitness+Studio",
    },
    hours: [
      { days: "Monday – Saturday", time: "05:00 AM – 11:00 PM" },
      { days: "Sunday", time: "06:00 AM – 02:00 PM" },
    ],
  },

  socials: {
    instagram: "https://instagram.com/thefitnessstudio_official",
    facebook: "https://facebook.com/thefitnessstudio",
    whatsapp: "https://wa.me/919876543210",
    phone: "tel:+919876543210",
  },

  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Gallery", href: "#gallery" },
    { name: "Membership", href: "#membership" },
    { name: "Contact", href: "#contact" },
  ],

  aboutFeatures: [
    {
      title: "STRENGTH",
      tagline: "Forged in Heavy Iron",
      description:
        "Engineered for high-volume hypertrophy and raw powerlifting. Olympic barbells, calibrated steel plates, and biomechanically perfected machines built to handle your heaviest lifts.",
      metric: "50+",
      metricLabel: "Pro Olympic Stations",
    },
    {
      title: "DISCIPLINE",
      tagline: "Unrelenting Work Ethic",
      description:
        "Discipline beats motivation every day. Train alongside focused, goal-driven lifters in an atmosphere sculpted to crush excuses and shatter personal records.",
      metric: "100%",
      metricLabel: "Hardcore Atmosphere",
    },
    {
      title: "TRANSFORMATION",
      tagline: "Visible, Measured Results",
      description:
        "Science-backed progressive overload, personalized nutrition frameworks, and elite coaching protocols designed to radically remodel your physique.",
      metric: "1,200+",
      metricLabel: "Physiques Transformed",
    },
  ],

  pricingPlans: [
    {
      id: "monthly",
      name: "MONTHLY",
      duration: "1 Month",
      price: "2,499",
      billingPeriod: "/ month",
      isPopular: false,
      description: "Ideal for committed individuals seeking peak flexibility with high-intensity training.",
      features: [
        "Full access to Heavy Weight & Cardio Arena",
        "Locker and shower facilities",
        "Initial physique assessment & orientation",
        "Open 7 days a week including early mornings",
        "Standard hydration & recovery lounge",
      ],
      badge: null,
    },
    {
      id: "quarterly",
      name: "QUARTERLY",
      duration: "3 Months",
      price: "5,999",
      billingPeriod: "/ 3 months",
      isPopular: true,
      description: "Our most chosen plan to witness permanent physical remodelling and strength gains.",
      features: [
        "Everything in Monthly Plan",
        "Custom bodybuilding split workout program",
        "Macro & nutrition guideline consultation",
        "1 Free 1-on-1 personal trainer deep dive",
        "Priority locker & towel service",
        "Access to premium power racks & lifting platforms",
      ],
      badge: "MOST POPULAR",
    },
    {
      id: "annual",
      name: "ANNUAL",
      duration: "12 Months",
      price: "18,999",
      billingPeriod: "/ 12 months",
      isPopular: false,
      description: "Uncompromising 365-day commitment for elite lifters and lifelong iron devotees.",
      features: [
        "Everything in Quarterly Plan",
        "Unlimited biometric body composition scans (InBody)",
        "Quarterly workout & diet plan overhauls",
        "4 Free 1-on-1 personal training sessions",
        "Dedicated VIP locker privileges",
        "Official THE FITNESS STUDIO athlete apparel kit",
      ],
      badge: "BEST VALUE",
    },
  ],

  galleryImages: [
    {
      title: "Olympic Free Weight Arena",
      category: "Strength Training",
      src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
      span: "col-span-12 md:col-span-8 md:row-span-2",
      height: "h-96 md:h-[500px]",
    },
    {
      title: "Heavy Dumbbell Arsenal",
      category: "Dumbbells & Equipment",
      src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
      span: "col-span-12 md:col-span-4",
      height: "h-64 md:h-[240px]",
    },
    {
      title: "Power Cage & Deadlift Platform",
      category: "Weightlifting",
      src: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
      span: "col-span-12 md:col-span-4",
      height: "h-64 md:h-[240px]",
    },
    {
      title: "Hardcore Conditioning Zone",
      category: "Workout Environment",
      src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=800&auto=format&fit=crop",
      span: "col-span-12 md:col-span-4",
      height: "h-64 md:h-[260px]",
    },
    {
      title: "Architectural Studio Interior",
      category: "Gym Interior",
      src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop",
      span: "col-span-12 md:col-span-4",
      height: "h-64 md:h-[260px]",
    },
    {
      title: "Isolation & Cable Zone",
      category: "Strength Training",
      src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800&auto=format&fit=crop",
      span: "col-span-12 md:col-span-4",
      height: "h-64 md:h-[260px]",
    },
  ],
};

/**
 * Generates WhatsApp URL with custom preset message
 */
export const getWhatsAppLink = (message) => {
  const defaultText = "Hello, I am interested in joining The Fitness Studio!";
  const text = message || defaultText;
  return `https://wa.me/${gymConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

/**
 * Generates WhatsApp URL for specific membership plan
 */
export const getMembershipWhatsAppLink = (planName) => {
  const text = `Hello, I am interested in the ${planName} Membership at The Fitness Studio.`;
  return `https://wa.me/${gymConfig.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

