/**
 * .what = the ascii twin of one fullwidth digit (０-９ → 0-9); any other character as is
 */
type AsAsciiDigit<TChar extends string> = TChar extends '０'
  ? '0'
  : TChar extends '１'
    ? '1'
    : TChar extends '２'
      ? '2'
      : TChar extends '３'
        ? '3'
        : TChar extends '４'
          ? '4'
          : TChar extends '５'
            ? '5'
            : TChar extends '６'
              ? '6'
              : TChar extends '７'
                ? '7'
                : TChar extends '８'
                  ? '8'
                  : TChar extends '９'
                    ? '9'
                    : TChar;

/**
 * .what = a string literal type with each fullwidth digit swapped for its ascii twin
 * .why  = keeps a fixture's literal type, so a type test that rejects a literal still tests that literal
 */
export type AsAsciiDigits<TInput extends string> = string extends TInput
  ? string
  : TInput extends `${infer TFirst}${infer TRest}`
    ? `${AsAsciiDigit<TFirst>}${AsAsciiDigits<TRest>}`
    : '';

/**
 * .what = swap each fullwidth digit (０-９) for its ascii twin (0-9)
 * .why  = the husky timestamp hook scans every staged file, test sources included. a clock fixture
 *         spelled with fullwidth digits has no ascii clock, so its source commits; this restores
 *         the real clock text at runtime, and its literal type at compile time
 * .note = mirrors declapract-typescript-ehmpathy `src/practices/husky/.test/asAsciiDigits.ts`
 */
export const asAsciiDigits = <const TInput extends string>(
  input: TInput,
): AsAsciiDigits<TInput> =>
  input.replace(/[０-９]/g, (digit) =>
    String.fromCharCode(digit.charCodeAt(0) - 0xfee0),
  ) as AsAsciiDigits<TInput>; // note: String.replace widens to string; the type above computes the same swap
