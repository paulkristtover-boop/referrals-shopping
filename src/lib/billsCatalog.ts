/** Nigeria bills catalog — categories, providers, plans */

export type BillCategory = 'airtime' | 'data' | 'electricity' | 'cable'

export type BillProvider = {
  code: string
  name: string
  category: BillCategory
  hint?: string
}

export type BillPlan = {
  id: string
  providerCode: string
  label: string
  amountNgn: number
  /** e.g. 1GB · 30 days */
  detail?: string
  /** custom = user types amount */
  custom?: boolean
}

export const BILL_TABS: { id: BillCategory; label: string; icon: string; blurb: string }[] = [
  { id: 'airtime', label: 'Airtime', icon: 'bi-phone', blurb: 'Top up any major network' },
  { id: 'data', label: 'Data', icon: 'bi-wifi', blurb: 'Pick a plan size' },
  { id: 'electricity', label: 'Power', icon: 'bi-lightning-charge', blurb: 'Prepaid meter token' },
  { id: 'cable', label: 'TV', icon: 'bi-tv', blurb: 'DStv, GOtv, StarTimes' },
]

export const BILL_PROVIDERS: BillProvider[] = [
  // Airtime
  { code: 'BIL099', name: 'MTN', category: 'airtime' },
  { code: 'BIL100', name: 'Glo', category: 'airtime' },
  { code: 'BIL102', name: 'Airtel', category: 'airtime' },
  { code: 'BIL103', name: '9mobile', category: 'airtime' },
  // Data — codes are illustrative; map to your FLW biller codes in production
  { code: 'MTN_DATA', name: 'MTN data', category: 'data', hint: 'Phone number receives the plan' },
  { code: 'GLO_DATA', name: 'Glo data', category: 'data' },
  { code: 'AIRTEL_DATA', name: 'Airtel data', category: 'data' },
  { code: '9MOBILE_DATA', name: '9mobile data', category: 'data' },
  // Electricity
  { code: 'IKEDC', name: 'IKEDC · Ikeja', category: 'electricity', hint: 'Meter number' },
  { code: 'EKEDC', name: 'EKEDC · Eko', category: 'electricity', hint: 'Meter number' },
  { code: 'AEDC', name: 'AEDC · Abuja', category: 'electricity', hint: 'Meter number' },
  { code: 'PHED', name: 'PHED · Port Harcourt', category: 'electricity', hint: 'Meter number' },
  { code: 'JED', name: 'JED · Jos', category: 'electricity', hint: 'Meter number' },
  { code: 'KEDCO', name: 'KEDCO · Kano', category: 'electricity', hint: 'Meter number' },
  { code: 'IBEDC', name: 'IBEDC · Ibadan', category: 'electricity', hint: 'Meter number' },
  { code: 'KAEDCO', name: 'KAEDCO · Kaduna', category: 'electricity', hint: 'Meter number' },
  { code: 'EEDC', name: 'EEDC · Enugu', category: 'electricity', hint: 'Meter number' },
  { code: 'BEDC', name: 'BEDC · Benin', category: 'electricity', hint: 'Meter number' },
  // Cable
  { code: 'DSTV', name: 'DStv', category: 'cable', hint: 'Smartcard number' },
  { code: 'GOTV', name: 'GOtv', category: 'cable', hint: 'IUC number' },
  { code: 'STARTIMES', name: 'StarTimes', category: 'cable', hint: 'Smartcard number' },
]

/** Suggested amounts / plans (UI). Final charge is amountNgn. */
export const BILL_PLANS: BillPlan[] = [
  // Airtime quick
  ...(['BIL099', 'BIL100', 'BIL102', 'BIL103'] as const).flatMap((code) =>
    [100, 200, 500, 1000, 2000, 5000].map((n) => ({
      id: `${code}_${n}`,
      providerCode: code,
      label: `₦${n.toLocaleString()}`,
      amountNgn: n,
      detail: 'Airtime',
    }))
  ),
  // Custom airtime
  ...(['BIL099', 'BIL100', 'BIL102', 'BIL103'] as const).map((code) => ({
    id: `${code}_custom`,
    providerCode: code,
    label: 'Other amount',
    amountNgn: 0,
    custom: true,
    detail: 'Type any amount (min ₦50)',
  })),
  // MTN-style data bundles (labels for users; amount is what we charge)
  { id: 'MTN_D_1', providerCode: 'MTN_DATA', label: '1GB', amountNgn: 500, detail: '~1 day–weekly style' },
  { id: 'MTN_D_2', providerCode: 'MTN_DATA', label: '2GB', amountNgn: 1000, detail: 'Small plan' },
  { id: 'MTN_D_3', providerCode: 'MTN_DATA', label: '3GB', amountNgn: 1500, detail: 'Popular' },
  { id: 'MTN_D_5', providerCode: 'MTN_DATA', label: '5GB', amountNgn: 2000, detail: 'Popular' },
  { id: 'MTN_D_10', providerCode: 'MTN_DATA', label: '10GB', amountNgn: 3500, detail: 'Monthly-style' },
  { id: 'MTN_D_15', providerCode: 'MTN_DATA', label: '15GB', amountNgn: 5000, detail: 'Heavy use' },
  { id: 'MTN_D_C', providerCode: 'MTN_DATA', label: 'Other', amountNgn: 0, custom: true, detail: 'Custom ₦' },
  // Glo
  { id: 'GLO_D_1', providerCode: 'GLO_DATA', label: '1.5GB', amountNgn: 500, detail: 'Starter' },
  { id: 'GLO_D_3', providerCode: 'GLO_DATA', label: '3GB', amountNgn: 1000, detail: 'Value' },
  { id: 'GLO_D_5', providerCode: 'GLO_DATA', label: '5GB', amountNgn: 1500, detail: 'Popular' },
  { id: 'GLO_D_10', providerCode: 'GLO_DATA', label: '10GB', amountNgn: 2500, detail: 'Monthly-style' },
  { id: 'GLO_D_20', providerCode: 'GLO_DATA', label: '20GB', amountNgn: 5000, detail: 'Heavy' },
  { id: 'GLO_D_C', providerCode: 'GLO_DATA', label: 'Other', amountNgn: 0, custom: true },
  // Airtel
  { id: 'AIR_D_1', providerCode: 'AIRTEL_DATA', label: '1GB', amountNgn: 500, detail: 'Starter' },
  { id: 'AIR_D_2', providerCode: 'AIRTEL_DATA', label: '2GB', amountNgn: 1000, detail: 'Popular' },
  { id: 'AIR_D_5', providerCode: 'AIRTEL_DATA', label: '5GB', amountNgn: 2000, detail: 'Popular' },
  { id: 'AIR_D_10', providerCode: 'AIRTEL_DATA', label: '10GB', amountNgn: 3000, detail: 'Monthly-style' },
  { id: 'AIR_D_15', providerCode: 'AIRTEL_DATA', label: '15GB', amountNgn: 5000, detail: 'Heavy' },
  { id: 'AIR_D_C', providerCode: 'AIRTEL_DATA', label: 'Other', amountNgn: 0, custom: true },
  // 9mobile
  { id: '9_D_1', providerCode: '9MOBILE_DATA', label: '1GB', amountNgn: 500, detail: 'Starter' },
  { id: '9_D_2', providerCode: '9MOBILE_DATA', label: '2.5GB', amountNgn: 1000, detail: 'Value' },
  { id: '9_D_5', providerCode: '9MOBILE_DATA', label: '5GB', amountNgn: 2000, detail: 'Popular' },
  { id: '9_D_11', providerCode: '9MOBILE_DATA', label: '11GB', amountNgn: 4000, detail: 'Monthly-style' },
  { id: '9_D_C', providerCode: '9MOBILE_DATA', label: 'Other', amountNgn: 0, custom: true },
  // Power top-ups
  ...(['IKEDC', 'EKEDC', 'AEDC', 'PHED', 'JED', 'KEDCO', 'IBEDC', 'KAEDCO', 'EEDC', 'BEDC'] as const).flatMap((code) =>
    [500, 1000, 2000, 5000, 10000].map((n) => ({
      id: `${code}_${n}`,
      providerCode: code,
      label: `₦${n.toLocaleString()}`,
      amountNgn: n,
      detail: 'Prepaid token',
    }))
  ),
  ...(['IKEDC', 'EKEDC', 'AEDC', 'PHED', 'JED', 'KEDCO', 'IBEDC', 'KAEDCO', 'EEDC', 'BEDC'] as const).map((code) => ({
    id: `${code}_custom`,
    providerCode: code,
    label: 'Other amount',
    amountNgn: 0,
    custom: true,
    detail: 'Min ₦50',
  })),
  // DStv-style bouquets (amounts indicative)
  { id: 'DSTV_Padi', providerCode: 'DSTV', label: 'Padi', amountNgn: 4400, detail: 'Bouquet · confirm on decoder' },
  { id: 'DSTV_Yanga', providerCode: 'DSTV', label: 'Yanga', amountNgn: 6000, detail: 'Bouquet' },
  { id: 'DSTV_Confam', providerCode: 'DSTV', label: 'Confam', amountNgn: 11000, detail: 'Bouquet' },
  { id: 'DSTV_Compact', providerCode: 'DSTV', label: 'Compact', amountNgn: 19000, detail: 'Bouquet' },
  { id: 'DSTV_CompactPlus', providerCode: 'DSTV', label: 'Compact Plus', amountNgn: 30000, detail: 'Bouquet' },
  { id: 'DSTV_Prem', providerCode: 'DSTV', label: 'Premium', amountNgn: 37000, detail: 'Bouquet' },
  { id: 'DSTV_C', providerCode: 'DSTV', label: 'Other amount', amountNgn: 0, custom: true },
  // GOtv
  { id: 'GOTV_Smallie', providerCode: 'GOTV', label: 'Smallie', amountNgn: 1900, detail: 'Bouquet' },
  { id: 'GOTV_Jinja', providerCode: 'GOTV', label: 'Jinja', amountNgn: 3900, detail: 'Bouquet' },
  { id: 'GOTV_Jolli', providerCode: 'GOTV', label: 'Jolli', amountNgn: 5800, detail: 'Bouquet' },
  { id: 'GOTV_Max', providerCode: 'GOTV', label: 'Max', amountNgn: 8500, detail: 'Bouquet' },
  { id: 'GOTV_C', providerCode: 'GOTV', label: 'Other amount', amountNgn: 0, custom: true },
  // StarTimes
  { id: 'ST_Nova', providerCode: 'STARTIMES', label: 'Nova', amountNgn: 2100, detail: 'Bouquet' },
  { id: 'ST_Basic', providerCode: 'STARTIMES', label: 'Basic', amountNgn: 4200, detail: 'Bouquet' },
  { id: 'ST_Smart', providerCode: 'STARTIMES', label: 'Smart', amountNgn: 7000, detail: 'Bouquet' },
  { id: 'ST_Super', providerCode: 'STARTIMES', label: 'Super', amountNgn: 14000, detail: 'Bouquet' },
  { id: 'ST_C', providerCode: 'STARTIMES', label: 'Other amount', amountNgn: 0, custom: true },
]

export function providersFor(cat: BillCategory) {
  return BILL_PROVIDERS.filter((p) => p.category === cat)
}

export function plansFor(providerCode: string) {
  return BILL_PLANS.filter((p) => p.providerCode === providerCode)
}
