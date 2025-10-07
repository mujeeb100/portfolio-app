
import { Home, Wallet, TrendingUp, Archive, Gift, CreditCard, User } from "lucide-react";

export const navItems = [
  { name: 'Home', icon: Home, active: true },
  { name: "Portfolios", icon: Wallet, path: "/portfolios" },
  { name: 'Lumpamentals', icon: TrendingUp },
  { name: 'Slack Archives', icon: Archive },
  { name: 'Refer a Friend', icon: Gift },
  { name: 'Gift a subscription', icon: CreditCard },
  { name: 'Account', icon: User },
];
