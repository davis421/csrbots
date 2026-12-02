import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description:
    "Lists the CSR buildings and states the December filing window.",
  async test(t) {
    await t.send(
      "Which CSR buildings need the annual bedbug filing, and when is the window?",
    );
    t.succeeded();
    t.calledTool("list_buildings");
    t.check(t.reply, includes(/December|Dec(?:ember)?\s*1/));
  },
});
