import { asAsciiDigits } from './asAsciiDigits';

describe('asAsciiDigits', () => {
  test('swaps each fullwidth digit for its ascii twin', () => {
    expect(asAsciiDigits('０１２３４５６７８９')).toEqual('0123456789');
  });

  test('leaves every other character as is', () => {
    expect(asAsciiDigits('v2-P１D-x')).toEqual('v2-P1D-x');
  });

  test('leaves a string with no fullwidth digit as is', () => {
    expect(asAsciiDigits('PT30M')).toEqual('PT30M');
  });
});
