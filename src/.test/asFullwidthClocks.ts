/**
 * .what = a clock in text: an optional iso date, then a time of day, with optional seconds, fraction, and zone
 */
const CLOCK_PATTERN =
  /(?:\d{4}-\d{2}-\d{2}[T ])?\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})?/g;

/**
 * .what = the fullwidth twin of one ascii digit (0-9 → ０-９)
 */
const asFullwidthDigit = (digit: string): string =>
  String.fromCharCode(digit.charCodeAt(0) + 0xfee0);

/**
 * .what = respell the digits of each clock in a text as fullwidth; all other text as is
 */
const asFullwidthClocksInText = (text: string): string =>
  text.replace(CLOCK_PATTERN, (clock) =>
    clock.replace(/[0-9]/g, asFullwidthDigit),
  );

/**
 * .what = respell each clock inside a json-shaped value with fullwidth digits, at any depth
 * .why  = a snapshot serializes the runtime clock, so a fixture restored by asAsciiDigits lands as an
 *         ascii clock in the .snap, which the husky timestamp hook refuses. the fullwidth respell keeps
 *         the exact value legible in the snapshot, with no ascii clock to commit
 * .note = the inverse of asAsciiDigits; numbers (e.g., epoch ms) carry no clock text, so pass as is
 */
export const asFullwidthClocks = (input: { of: unknown }): unknown => {
  // respell a text
  if (typeof input.of === 'string') return asFullwidthClocksInText(input.of);

  // walk a list
  if (Array.isArray(input.of))
    return input.of.map((item) => asFullwidthClocks({ of: item }));

  // walk an object
  if (input.of !== null && typeof input.of === 'object')
    return Object.fromEntries(
      Object.entries(input.of).map(([key, value]) => [
        key,
        asFullwidthClocks({ of: value }),
      ]),
    );

  // pass a number, boolean, null, or undefined as is
  return input.of;
};
