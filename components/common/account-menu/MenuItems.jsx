import {
  RiUserLine,
  RiShoppingBag3Line,
  RiHeartLine,
  RiCarLine,
} from "react-icons/ri";

export const MENU_ITEMS = [
  { href: "/account", label: "My Account", icon: RiUserLine },
  { href: "/account/orders", label: "Orders", icon: RiShoppingBag3Line },
  { href: "/account/wishlist", label: "Wishlist", icon: RiHeartLine },
  { href: "/account/vehicles", label: "Saved Vehicles Parts", icon: RiCarLine },
];
