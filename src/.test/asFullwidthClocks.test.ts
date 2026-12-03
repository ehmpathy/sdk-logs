import { asAsciiDigits } from './asAsciiDigits';
import { asFullwidthClocks } from './asFullwidthClocks';

const TEST_CASES = [
  {
    description: 'respells an iso timestamp',
    given: { of: asAsciiDigits('２０２６-０５-０３T１２:００:００.０００Z') },
    expect: { output: '２０２６-０５-０３T１２:００:００.０００Z' },
  },
  {
    description: 'respells a clock inside json text, and leaves other digits',
    given: {
      of: asAsciiDigits('{"msg":"msg 7","timestamp":"２０２６-０５-０３T１２:００:０１Z"}'),
    },
    expect: { output: '{"msg":"msg 7","timestamp":"２０２６-０５-０３T１２:００:０１Z"}' },
  },
  {
    description: 'respells a bare time of day',
    given: { of: asAsciiDigits('at １４:３０:４５') },
    expect: { output: 'at １４:３０:４５' },
  },
  {
    description: 'leaves text with no clock as is',
    given: { of: 'v2 has 3 items on 2026-05-03' },
    expect: { output: 'v2 has 3 items on 2026-05-03' },
  },
  {
    description: 'walks objects and lists, and passes numbers, booleans, null as is',
    given: {
      of: {
        timestamp: 1777809600000,
        events: [{ at: asAsciiDigits('２０２６-０５-０３T１２:００:００Z'), ok: true }],
        metadata: null,
      },
    },
    expect: {
      output: {
        timestamp: 1777809600000,
        events: [{ at: '２０２６-０５-０３T１２:００:００Z', ok: true }],
        metadata: null,
      },
    },
  },
];

describe('asFullwidthClocks', () => {
  TEST_CASES.map((thisCase) =>
    test(thisCase.description, () => {
      const output = asFullwidthClocks({ of: thisCase.given.of });
      expect(output).toEqual(thisCase.expect.output);
    }),
  );

  test('round trips with asAsciiDigits', () => {
    const clock = asAsciiDigits('２０２６-０５-０３T１２:００:００.０００Z');
    const respelled = asFullwidthClocks({ of: clock });
    expect(typeof respelled).toBe('string');
    expect(asAsciiDigits(String(respelled))).toEqual(clock);
  });
});
