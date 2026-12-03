import * as sdkAwsCloudwatch from '@aws-sdk/client-cloudwatch-logs';

const { CloudWatchLogsClient, GetLogEventsCommand } = sdkAwsCloudwatch;

/**
 * .what = read a log stream's events once cloudwatch has indexed the count expected, or at the deadline
 * .why  = cloudwatch indexes put events after a delay that varies by region and load; a fixed sleep
 *         reads too early under a slow index and flakes (0 of 5 seen, us-west-2). a poll waits only as
 *         long as the index needs, and at the deadline returns what it saw so the caller's assertion
 *         names the shortfall
 */
export const getAllLogEventsIndexed = async (input: {
  region: string;
  logGroupName: string;
  logStreamName: string;
  countExpected: number;
}): Promise<{ events: sdkAwsCloudwatch.OutputLogEvent[] }> => {
  const client = new CloudWatchLogsClient({ region: input.region });
  const deadline = Date.now() + 30_000;

  // read the stream; retry until the count lands or the deadline passes
  const readUntilIndexed = async (): Promise<{
    events: sdkAwsCloudwatch.OutputLogEvent[];
  }> => {
    const response = await client.send(
      new GetLogEventsCommand({
        logGroupName: input.logGroupName,
        logStreamName: input.logStreamName,
      }),
    );
    const events = response.events ?? [];
    if (events.length >= input.countExpected) return { events };
    if (Date.now() >= deadline) return { events };
    await new Promise((r) => setTimeout(r, 1_000));
    return readUntilIndexed();
  };

  return readUntilIndexed();
};
