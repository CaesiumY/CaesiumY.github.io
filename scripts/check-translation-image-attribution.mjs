#!/usr/bin/env node

/**
 * 번역 글의 로컬 이미지마다 출처 주석이 있는지 검사합니다(AGENTS.md 이미지 규칙).
 *
 * 핫링크하지 않고 저장소에 둔 그림은 둘 중 하나여야 합니다. 이미지 바로 위에
 * 빈 줄 하나를 두고 다음 주석을 씁니다.
 *   <!-- 원본 이미지: <원본 URL> (한국어로 다시 그림: <PR URL>) -->
 *   <!-- 직접 만든 그림 -->
 */

import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REDRAWN =
  /^<!-- 원본 이미지: https?:\/\/\S+ \(한국어로 다시 그림: https:\/\/github\.com\/CaesiumY\/CaesiumY\.github\.io\/pull\/\d+\) -->$/;
const SELF_MADE = "<!-- 직접 만든 그림 -->";
// 인라인(![a](x)), 참조(![a][id], ![a][]), 단축(![a]) 표기. alt 의 대괄호는 한 겹까지 허용.
const IMAGE =
  /!\[((?:[^[\]]|\[[^\]]*\])*)\](?:\(\s*(?:<([^>]*)>|([^)\s]+))|\[([^\]]*)\])?/g;
const DEFINITION = /^ {0,3}\[([^\]^][^\]]*)\]:\s*(?:<([^>]*)>|(\S+))/;
const REMOTE = /^(?:https?:)?\/\//i;

const normalizeLabel = label => label.trim().replace(/\s+/g, " ").toLowerCase();

// 펜스 코드 블록 안의 줄은 빈 줄로 바꿔 줄 번호를 지킨다.
function withoutFences(lines) {
  let fence = null;
  return lines.map(line => {
    if (fence) {
      const closing = line.match(/^ {0,3}(`{3,}|~{3,})[ \t]*$/);
      if (
        closing?.[1][0] === fence.character &&
        closing[1].length >= fence.length
      ) {
        fence = null;
      }
      return "";
    }

    const opening = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (!opening) return line;
    fence = { character: opening[1][0], length: opening[1].length };
    return "";
  });
}

export function findUnattributedImages(markdown) {
  const lines = markdown.split(/\r?\n/);
  const prose = withoutFences(lines);
  const definitions = new Map();
  for (const line of prose) {
    const match = line.match(DEFINITION);
    if (match) {
      definitions.set(normalizeLabel(match[1]), match[2] ?? match[3]);
    }
  }

  const found = [];
  prose.forEach((line, index) => {
    const locals = [];
    for (const match of line.replace(/(`+)[\s\S]*?\1/g, "").matchAll(IMAGE)) {
      const [, alt, angled, plain, label] = match;
      const src =
        angled ?? plain ?? definitions.get(normalizeLabel(label || alt));
      if (src !== undefined && !REMOTE.test(src)) locals.push(src);
    }
    if (locals.length === 0) return;

    let above = index - 1;
    while (above >= 0 && lines[above].trim() === "") above--;
    const comment = lines[above]?.trim() ?? "";
    const attributed =
      index - above > 1 && (REDRAWN.test(comment) || comment === SELF_MADE);

    // 주석 하나는 그림 하나만 덮는다. 같은 줄의 두 번째 그림부터는 줄을 나눠야 한다.
    for (const src of locals.slice(attributed ? 1 : 0)) {
      found.push({ line: index + 1, src });
    }
  });

  return found;
}

function run(root) {
  const failures = [];
  for (const entry of readdirSync(root, { recursive: true })) {
    if (!entry.endsWith(".md") || path.basename(entry).startsWith("_")) continue;
    const file = path.join(root, entry);
    for (const image of findUnattributedImages(readFileSync(file, "utf8"))) {
      failures.push({ file, ...image });
    }
  }

  if (failures.length === 0) {
    process.stdout.write("✅ 번역 글의 로컬 이미지에 출처 주석 있음\n");
    return;
  }

  process.stderr.write(
    `❌ 출처 주석이 없거나 형식이 다른 이미지 (${failures.length}건):\n`
  );
  for (const failure of failures) {
    const relative = path.relative(process.cwd(), failure.file);
    process.stderr.write(`  ${relative}:${failure.line} ${failure.src}\n`);
  }
  process.stderr.write(
    "\n이미지 위에 빈 줄 하나를 두고 주석을 씁니다.\n" +
      "  <!-- 원본 이미지: <원본 URL> (한국어로 다시 그림: <PR URL>) -->\n" +
      "  <!-- 직접 만든 그림 -->\n" +
      "원본에 이미지 URL이 없으면 글 URL을 씁니다. PR URL은 PR을 만든 직후에 채웁니다.\n"
  );
  process.exitCode = 1;
}

const isCli =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCli) {
  const repoRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    ".."
  );
  run(process.argv[2] ?? path.join(repoRoot, "contents/blog/translation"));
}
