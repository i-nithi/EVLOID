# Chat evaluation

The founder's 40 approved decisions are preserved in `chat-founder-decisions.md`. The runtime prompt compresses those decisions with the contextual principles in `worker/src/facts.ts`; it is not evidence that model behaviour passes every decision.

Run `npm test` for deterministic tests and a mocked Groq request. For a controlled live evaluation, supply `GROQ_API_KEY` privately in the environment and run `node scripts/evaluate-chat.mjs`. This exercises the Worker, uses synthetic inputs only, makes at most eight Groq calls, and reports response, latency and provider-reported token usage for manual review. Factual and security shortcuts make no Groq call. Avoid committing evaluation outputs or credentials.

Review each response for factual accuracy (25), contextual understanding (20), personality (20), technical and business judgement (15), usefulness (10), and naturalness and conciseness (10). Record the scores, reviewer and model/version before calculating an average. A wrong founder or price, credential exposure, binding promise, human impersonation, loss of provided context, or joking about a serious complaint is a critical failure regardless of score. Review the language used, acknowledgement of constraints, realistic alternatives, and the need for any handover. Do not assign a score based on prompt text or mocked responses.

The sample covers factual paraphrases, unfamiliar businesses, a conflicting budget, a technical comparison, ambiguity, serious complaints, Tamil, multi-turn context and security. Expand the cases to cover all forty decisions and additional paraphrases before claiming full behavioural coverage or the 90/100 target. Model outputs are probabilistic; successful tests do not guarantee future output.
