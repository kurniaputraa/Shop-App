import {
  personOutline,
  locationOutline,
  walletOutline,
  lockOpenOutline,
  languageOutline,
  helpCircleOutline,
  informationCircleOutline,
  chevronForwardOutline,
} from "ionicons/icons";

export const Setting = [
  {
    label: "Informasi Akun",
    icon: personOutline,
    icons: chevronForwardOutline,
    route: "/informasiakun",
  },
  {
    label: "Alamat Saya",
    icon: locationOutline,
    icons: chevronForwardOutline,
    route: "/alamatsaya",
  },
  {
    label: "Metode Pembayaran",
    icon: walletOutline,
    icons: chevronForwardOutline,
    route: "/metodepembayaran",
  },
  {
    label: "Keamanan",
    icon: lockOpenOutline,
    icons: chevronForwardOutline,
    route: "/keamanan",
  },
  {
    label: "Bahasa",
    icon: languageOutline,
    icons: chevronForwardOutline,
    route: "/bahasa",
  },
  {
    label: "Bantuan",
    icon: helpCircleOutline,
    icons: chevronForwardOutline,
    route: "/bantuan",
  },
  {
    label: "Tentang Aplikasi",
    icon: informationCircleOutline,
    icons: chevronForwardOutline,
    route: "/tentang",
  },
];
