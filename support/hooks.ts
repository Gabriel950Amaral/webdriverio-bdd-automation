import { After } from '@wdio/cucumber-framework';

type ScenarioResult = {
  result?: {
    status?: string;
  };
};

After(async function (scenario: ScenarioResult) {
  if (scenario.result?.status !== 'FAILED') {
    return;
  }

  const screenshot = await browser.takeScreenshot();
  await this.attach(screenshot, 'image/png');
});
