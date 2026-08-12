import { rmSync } from 'node:fs';

const chromeArgs = [
  '--window-size=1440,900',
  '--disable-dev-shm-usage',
  '--no-sandbox',
];

if (process.env.CI) {
  chromeArgs.push('--headless=new', '--disable-gpu');
}

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./features/**/*.feature'],
  exclude: [],
  maxInstances: process.env.CI ? 1 : 2,
  capabilities: [
    {
      browserName: 'chrome',
      acceptInsecureCerts: true,
      'goog:chromeOptions': {
        args: chromeArgs,
      },
    },
  ],
  logLevel: 'warn',
  bail: 0,
  baseUrl: 'https://www.saucedemo.com',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,
  services: [],
  framework: 'cucumber',
  onPrepare: () => {
    rmSync('allure-results', { recursive: true, force: true });
  },
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
        useCucumberStepReporter: true,
      },
    ],
  ],
  cucumberOpts: {
    import: [
      './features/step-definitions/authentication.steps.ts',
      './features/step-definitions/products.steps.ts',
      './features/step-definitions/cart.steps.ts',
      './features/step-definitions/checkout.steps.ts',
      './support/hooks.ts',
    ],
    backtrace: false,
    dryRun: false,
    failFast: false,
    name: [],
    snippets: true,
    source: true,
    strict: true,
    tags: process.env.TAGS ?? '',
    timeout: 60000,
    ignoreUndefinedDefinitions: false,
  },
  beforeScenario: async () => {
    await browser.deleteCookies();
  },
};
