import {
  clipboardOutline,
  heartOutline,
  settingsOutline,
  ticketOutline,
} from "ionicons/icons";

export const menu = [
  {
    title: "Pesanan",
    icon: clipboardOutline,
    route: "/pesanan",
  },
  {
    title: "Wishlist",
    icon: heartOutline,
    route: "/wishlist",
  },
  {
    title: "Voucher",
    icon: ticketOutline,
    route: "/voucher",
  },
  {
    title: "Pengaturan",
    icon: settingsOutline,
    route: "/pengaturan",
  },
];