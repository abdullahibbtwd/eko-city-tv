export type VipPlan = {
  id: string;
  name: string;
  priceNaira: number;
  originalNaira?: number;
  discountLabel?: string;
  period: string;
  perks: string[];
};

export type CoinPack = {
  id: string;
  coins: number;
  bonusCoins?: number;
  bonusLabel?: string;
  priceNaira: number;
};

export type PaymentMethod = {
  id: string;
  label: string;
  hint: string;
};

/** Demo catalogue — swap for commerce/entitlements API later */
export const unlockEpisodeCostCoins = 60;

export const vipPlans: VipPlan[] = [
  {
    id: "vip-weekly",
    name: "Weekly VIP",
    priceNaira: 1_500,
    originalNaira: 2_500,
    discountLabel: "40% OFF",
    period: "7 days",
    perks: ["Unlimited Viewing", "1080p"],
  },
  {
    id: "vip-monthly",
    name: "Monthly VIP",
    priceNaira: 4_500,
    originalNaira: 7_500,
    discountLabel: "40% OFF",
    period: "30 days",
    perks: ["Unlimited Viewing", "1080p"],
  },
  {
    id: "vip-yearly",
    name: "Yearly VIP",
    priceNaira: 29_999,
    originalNaira: 54_000,
    discountLabel: "44% OFF",
    period: "12 months",
    perks: ["Unlimited Viewing", "4K"],
  },
];

export const coinPacks: CoinPack[] = [
  {
    id: "coins-300",
    coins: 300,
    priceNaira: 1_200,
  },
  {
    id: "coins-500",
    coins: 500,
    bonusCoins: 75,
    bonusLabel: "+15%",
    priceNaira: 2_000,
  },
  {
    id: "coins-1200",
    coins: 1_200,
    bonusCoins: 300,
    bonusLabel: "+25%",
    priceNaira: 4_500,
  },
  {
    id: "coins-2500",
    coins: 2_500,
    bonusCoins: 1_250,
    bonusLabel: "+50%",
    priceNaira: 8_500,
  },
];

export const paymentMethods: PaymentMethod[] = [
  { id: "card", label: "Card", hint: "Visa · Verve · Mastercard" },
  { id: "transfer", label: "Transfer", hint: "Bank transfer" },
  { id: "ussd", label: "USSD", hint: "*737# & more" },
  { id: "wallet", label: "Wallet", hint: "OPay · PalmPay" },
];

export function formatNaira(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
