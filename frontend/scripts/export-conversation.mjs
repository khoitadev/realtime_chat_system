#!/usr/bin/env node
/**
 * Export Cursor agent transcript (JSONL) → frontend/conversation.md
 *
 * Usage:
 *   node scripts/export-conversation.mjs
 *   node scripts/export-conversation.mjs --append   # only new turns after last in file
 *   node scripts/export-conversation.mjs --transcript <path-to.jsonl>
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_ROOT = path.resolve(__dirname, "..");
const OUT_FILE = path.join(FRONTEND_ROOT, "conversation.md");
function findDefaultTranscript() {
  const home = process.env.USERPROFILE || process.env.HOME || "";
  const candidates = [
    path.join(
      home,
      ".cursor/projects/e-workspace-realtime-chat-system/agent-transcripts/c0621eda-b212-481f-bf76-c3f95be0a5cc/c0621eda-b212-481f-bf76-c3f95be0a5cc.jsonl",
    ),
    path.resolve(FRONTEND_ROOT, "../.cursor/projects/e-workspace-realtime-chat-system/agent-transcripts/c0621eda-b212-481f-bf76-c3f95be0a5cc/c0621eda-b212-481f-bf76-c3f95be0a5cc.jsonl"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return candidates[0];
}

const DEFAULT_TRANSCRIPT = findDefaultTranscript();

const args = process.argv.slice(2);
const appendOnly = args.includes("--append");
const transcriptArg = args.find((a, i) => args[i - 1] === "--transcript");
const transcriptPath = transcriptArg
  ? path.resolve(transcriptArg)
  : process.env.CURSOR_TRANSCRIPT || DEFAULT_TRANSCRIPT;

function extractText(content) {
  if (!Array.isArray(content)) return "";
  const parts = [];
  for (const block of content) {
    if (block.type === "text" && block.text) {
      let text = block.text;
      text = text.replaceAll(/<user_query>\n?/g, "").replaceAll("</user_query>", "");
      text = text.replaceAll("[REDACTED]", "").trim();
      if (text) parts.push(text);
    }
  }
  return parts.join("\n\n").trim();
}

function hasToolUse(content) {
  return Array.isArray(content) && content.some((b) => b.type === "tool_use");
}

function parseTranscript(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const turns = [];
  let turn = null;

  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      continue;
    }
    const role = row.role;
    const text = extractText(row.message?.content);
    const tools = hasToolUse(row.message?.content);

    if (role === "user") {
      if (turn) turns.push(turn);
      turn = { user: text, assistant: [] };
    } else if (role === "assistant" && turn) {
      if (text) turn.assistant.push(text);
      if (tools && !text) turn.assistant.push("[Các bước tool: đọc/ghi file, shell, tìm kiếm codebase — không export chi tiết]");
      else if (tools && text) turn.assistant.push("[Kèm các bước tool — không export chi tiết]");
    }
  }
  if (turn) turns.push(turn);
  return turns;
}

function formatTurn(n, turn) {
  const lines = [`## Turn ${n}`, "", "### User", "", turn.user || "_(empty)_", ""];
  for (let i = 0; i < turn.assistant.length; i++) {
    const label = turn.assistant.length > 1 ? `### Assistant (${i + 1})` : "### Assistant";
    lines.push(label, "", turn.assistant[i], "");
  }
  lines.push("---", "");
  return lines.join("\n");
}

function readLastTurnIndex(md) {
  const m = [...md.matchAll(/^## Turn (\d+)/gm)];
  if (!m.length) return 0;
  return Math.max(...m.map((x) => Number.parseInt(x[1], 10)));
}

function buildHeader(transcriptPath) {
  const now = new Date().toISOString();
  return `# Conversation log — frontend (realtime-chat-system)

> File này ghi lại cuộc trò chuyện Cursor về **frontend** và tích hợp hệ thống.
> Transcript nguồn: \`${path.relative(FRONTEND_ROOT, transcriptPath).replaceAll("\\", "/")}\`
> Cập nhật lần cuối: ${now}
>
> **Tự động cập nhật:** Agent append turn mới vào cuối file (xem \`.cursor/rules/conversation-log.mdc\`).
> **Export thủ công:** \`node scripts/export-conversation.mjs\` hoặc \`--append\` để chỉ thêm turn mới.

---

`;
}

function main() {
  if (!fs.existsSync(transcriptPath)) {
    console.error(`Transcript not found: ${transcriptPath}`);
    process.exit(1);
  }

  const turns = parseTranscript(transcriptPath);
  let startTurn = 1;
  let body = "";

  if (appendOnly && fs.existsSync(OUT_FILE)) {
    const existing = fs.readFileSync(OUT_FILE, "utf8");
    startTurn = readLastTurnIndex(existing) + 1;
    const newTurns = turns.slice(startTurn - 1);
    if (newTurns.length === 0) {
      console.log("No new turns to append.");
      return;
    }
    body = existing.trimEnd() + "\n\n" + newTurns.map((t, i) => formatTurn(startTurn + i, t)).join("\n");
    fs.writeFileSync(OUT_FILE, body + "\n", "utf8");
    console.log(`Appended ${newTurns.length} turn(s) to ${OUT_FILE}`);
    return;
  }

  body =
    buildHeader(transcriptPath) + turns.map((t, i) => formatTurn(i + 1, t)).join("\n");
  fs.writeFileSync(OUT_FILE, body, "utf8");
  console.log(`Wrote ${turns.length} turn(s) to ${OUT_FILE}`);
}

main();
