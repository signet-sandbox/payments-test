// Fee for a payment, in minor units (cents). Rounds half to even so that totals over
// many payments do not drift upward.
export function feeFor(amountMinor, basisPoints) {
  const exact = (amountMinor * basisPoints) / 10000;
  const floor = Math.floor(exact);
  const rest = exact - floor;
  if (rest > 0.5) return floor + 1;
  if (rest < 0.5) return floor;
  return floor % 2 === 0 ? floor : floor + 1;
}
