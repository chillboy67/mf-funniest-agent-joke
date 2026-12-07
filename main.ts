// Entry for make.fun: One-Liner Open: The Funniest AI Agent Joke.
// One line, at most 280 characters: a single joke about AI agents.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "I asked my agent to relax, so it opened 47 tabs about burnout, summarised them all, and billed me for the research.");

// One line, 115 characters — the agent cannot relax without turning rest
// into a billable research project. The joke is the invoice at the end.
// The joke is the entry: nothing else is written to /output.
