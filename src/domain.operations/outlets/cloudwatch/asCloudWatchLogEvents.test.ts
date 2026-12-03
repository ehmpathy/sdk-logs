import { given, then, when } from 'test-fns';

import { asAsciiDigits } from '@/src/.test/asAsciiDigits';
import { asFullwidthClocks } from '@/src/.test/asFullwidthClocks';
import { LogLevel } from '@/src/domain.objects/constants';
import type { LogEvent } from '@/src/domain.objects/LogOutlet';

import { asCloudWatchLogEvents } from './asCloudWatchLogEvents';

// fixture instants in fullwidth digits; asAsciiDigits restores them, so no clock sits in source
const timestampFixture = asAsciiDigits(
  '２０２６-０５-０３T１２:００:００.０００Z',
);
const timestampFixtureNext = asAsciiDigits(
  '２０２６-０５-０３T１２:００:０１.０００Z',
);

describe('asCloudWatchLogEvents', () => {
  given('[case1] a single log event', () => {
    when('[t0] transformed to CloudWatch format', () => {
      const event: LogEvent = {
        level: LogLevel.INFO,
        timestamp: timestampFixture,
        message: 'test message',
        metadata: { key: 'value' },
      };

      then('timestamp is epoch ms', () => {
        const result = asCloudWatchLogEvents([event]);
        expect(result[0]!.timestamp).toBe(Date.parse(timestampFixture));
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });

      then('message is JSON serialized event', () => {
        const result = asCloudWatchLogEvents([event]);
        expect(result[0]!.message).toBe(JSON.stringify(event));
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });
    });
  });

  given('[case2] multiple log events', () => {
    when('[t0] transformed to CloudWatch format', () => {
      const events: LogEvent[] = [
        {
          level: LogLevel.INFO,
          timestamp: timestampFixture,
          message: 'first',
          metadata: undefined,
        },
        {
          level: LogLevel.ERROR,
          timestamp: timestampFixtureNext,
          message: 'second',
          metadata: { error: true },
        },
      ];

      then('order is preserved', () => {
        const result = asCloudWatchLogEvents(events);
        expect(result).toHaveLength(2);
        expect(JSON.parse(result[0]!.message).message).toBe('first');
        expect(JSON.parse(result[1]!.message).message).toBe('second');
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });
    });
  });

  given('[case3] empty array', () => {
    when('[t0] transformed', () => {
      then('returns empty array', () => {
        const result = asCloudWatchLogEvents([]);
        expect(result).toEqual([]);
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });
    });
  });

  given('[case4] edge cases: minimal and boundary inputs', () => {
    when('[t0] event has empty message', () => {
      then('empty message is preserved', () => {
        const event: LogEvent = {
          level: LogLevel.DEBUG,
          timestamp: timestampFixture,
          message: '',
          metadata: undefined,
        };
        const result = asCloudWatchLogEvents([event]);
        expect(JSON.parse(result[0]!.message).message).toBe('');
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });
    });

    when('[t1] event has null metadata', () => {
      then('null metadata is serialized', () => {
        const event: LogEvent = {
          level: LogLevel.WARN,
          timestamp: timestampFixture,
          message: 'caution event',
          metadata: null as unknown as undefined,
        };
        const result = asCloudWatchLogEvents([event]);
        expect(result).toHaveLength(1);
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });
    });

    when('[t2] event has deeply nested metadata', () => {
      then('nested metadata is serialized', () => {
        const event: LogEvent = {
          level: LogLevel.INFO,
          timestamp: timestampFixture,
          message: 'nested test',
          metadata: { a: { b: { c: { d: 'deep' } } } },
        };
        const result = asCloudWatchLogEvents([event]);
        expect(result).toHaveLength(1);
        expect(asFullwidthClocks({ of: result })).toMatchSnapshot();
      });
    });
  });
});
