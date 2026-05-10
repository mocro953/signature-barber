export type ServiceId =
  | "barbe-simple"
  | "coupe-simple"
  | "coupe-barbe"
  | "transformation-capillaire";

export type BarberService = {
  id: ServiceId;
  name: string;
  price: number;
  duration: string;
  description: string;
  finish: string;
};

export type CustomerDetails = {
  name: string;
  phone: string;
  email: string;
  message?: string;
};

export type BookingRequest = {
  serviceId: ServiceId;
  date: string;
  time: string;
  customer: CustomerDetails;
  source: "website";
  status: "pending";
};

export type NotificationChannel = "email" | "sms";

export type BookingNotification = {
  channel: NotificationChannel;
  recipient: string;
  booking: BookingRequest;
};

export type SocialLink = {
  id: "tiktok" | "instagram" | "snapchat";
  label: string;
  displayName: string;
  handle: string;
  detail: string;
  href: string;
};

export const brand = {
  name: "SIGNATURE BARBER",
  city: "Trélissac",
  phone: "06 41 53 70 84",
  phoneHref: "tel:+33641537084",
  legalOwner: "Mehmet Ustaoglu",
  legalStatus:
    "Activité privée / coiffeur privé — informations provisoires en attente de déclaration officielle.",
  tagline: "Site vitrine & réservation privée.",
};

export const socialLinks: SocialLink[] = [
  {
    id: "tiktok",
    label: "TikTok",
    displayName: "signature_brb",
    handle: "@signature_brb",
    detail: "Transformations",
    href: "#",
  },
  {
    id: "instagram",
    label: "Instagram",
    displayName: "Signature barber",
    handle: "@_signature__studio_",
    detail: "Portfolio coupes",
    href: "#",
  },
  {
    id: "snapchat",
    label: "Snapchat",
    displayName: "mkerimmm7",
    handle: "mkerimmm7",
    detail: "Réponse rapide",
    href: "#",
  },
];

export const legalNotice = {
  title: "Mentions légales",
  business: "SIGNATURE BARBER",
  description: "Coiffeur privé sur rendez-vous à Trélissac.",
  ownerLabel: "Responsable",
  owner: brand.legalOwner,
  addressLabel: "Adresse",
  address: "Trélissac, France",
  statusLabel: "Statut",
  status: brand.legalStatus,
  contactLabel: "Contact",
  contact: `Téléphone : ${brand.phone}`,
  copyright: "© 2026 Signature Barber. Tous droits réservés.",
  tagline: brand.tagline,
};

export const services: BarberService[] = [
  {
    id: "barbe-simple",
    name: "Barbe simple",
    price: 5,
    duration: "20 min",
    description: "Contour net, ligne propre et finition précise.",
    finish: "Ligne chaude",
  },
  {
    id: "coupe-simple",
    name: "Coupe simple",
    price: 20,
    duration: "35 min",
    description: "Coupe masculine maîtrisée, adaptée à ta forme de visage.",
    finish: "Dégradé propre",
  },
  {
    id: "coupe-barbe",
    name: "Coupe + barbe",
    price: 25,
    duration: "50 min",
    description: "Service complet pour une silhouette nette et cohérente.",
    finish: "Signature complète",
  },
  {
    id: "transformation-capillaire",
    name: "Transformation capillaire",
    price: 30,
    duration: "65 min",
    description: "Changement travaillé, conseil morphologie et finition premium.",
    finish: "Nouveau style",
  },
];

export const timeSlots = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}
