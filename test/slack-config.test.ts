import assert from "node:assert/strict";
import { test } from "node:test";
import { slackPluginConfigFromEnv } from "../src/slack/config.ts";

const env = { SLACK_BOT_TOKEN: "xoxb-test", SLACK_APP_TOKEN: "xapp-test" };

test("SLACK_WEB_UI_LINKS=false turns off web UI links, and anything else keeps them", () => {
  assert.equal(slackPluginConfigFromEnv(env)?.webUiLinks, undefined);
  assert.equal(slackPluginConfigFromEnv({ ...env, SLACK_WEB_UI_LINKS: "true" })?.webUiLinks, undefined);
  assert.equal(slackPluginConfigFromEnv({ ...env, SLACK_WEB_UI_LINKS: "false" })?.webUiLinks, false);
  assert.throws(() => slackPluginConfigFromEnv({ ...env, SLACK_WEB_UI_LINKS: "nope" }), /SLACK_WEB_UI_LINKS/);
});

test("SLACK_SETTINGS_URL sets the settings link, and a blank value leaves it unset", () => {
  const url = "https://console.example.com/agents/scout";
  assert.equal(slackPluginConfigFromEnv({ ...env, SLACK_SETTINGS_URL: url })?.settingsUrl, url);
  assert.equal(slackPluginConfigFromEnv({ ...env, SLACK_SETTINGS_URL: "  " })?.settingsUrl, undefined);
});
