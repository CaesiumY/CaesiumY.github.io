import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { findUnattributedImages } from "./check-translation-image-attribution.mjs";

const scriptPath = fileURLToPath(
  new URL("./check-translation-image-attribution.mjs", import.meta.url)
);

const PR = "https://github.com/CaesiumY/CaesiumY.github.io/pull/12";
const REDRAWN = `<!-- 원본 이미지: https://example.com/a.png (한국어로 다시 그림: ${PR}) -->`;
const lines = list => list.map(item => item.line);
const check = (...markdown) => findUnattributedImages(markdown.join("\n"));

test("accepts a redrawn diagram with source and PR URL above it", () => {
  assert.deepEqual(check(REDRAWN, "", "![설명](./a.png)"), []);
});

test("accepts artwork marked as self-made", () => {
  assert.deepEqual(
    check("<!-- 직접 만든 그림 -->", "", "![설명](./a.png)"),
    []
  );
});

test("ignores hotlinked images", () => {
  assert.deepEqual(check("![설명](https://example.com/a.png)"), []);
});

test("reports a local image with no comment", () => {
  assert.deepEqual(lines(check("본문", "", "![설명](./a.png)")), [3]);
});

test("reports a comment without the PR URL", () => {
  assert.deepEqual(
    lines(
      check(
        "<!-- 원본 이미지: https://example.com/a.png -->",
        "",
        "![설명](./a.png)"
      )
    ),
    [3]
  );
});

test("reports a comment that is not separated by a blank line", () => {
  assert.deepEqual(lines(check(REDRAWN, "![설명](./a.png)")), [2]);
});

test("does not let one comment cover a second image", () => {
  assert.deepEqual(
    lines(check(REDRAWN, "", "![하나](./a.png)", "", "![둘](./b.png)")),
    [5]
  );
});

test("ignores image examples in code blocks and inline code", () => {
  assert.deepEqual(
    check(
      "```markdown",
      "![예시](./a.png)",
      "```",
      "본문의 `![예시](./b.png)` 문법"
    ),
    []
  );
});

test("CLI checks translation posts and skips underscore files", () => {
  const root = mkdtempSync(path.join(tmpdir(), "attribution-"));
  try {
    mkdirSync(path.join(root, "post"));
    writeFileSync(path.join(root, "post", "_draft.md"), "![a](./a.png)\n");
    const clean = spawnSync(process.execPath, [scriptPath, root], {
      encoding: "utf8",
    });
    assert.equal(clean.status, 0, clean.stderr);

    writeFileSync(path.join(root, "post", "index.md"), "![a](./a.png)\n");
    const dirty = spawnSync(process.execPath, [scriptPath, root], {
      encoding: "utf8",
    });
    assert.equal(dirty.status, 1);
    assert.match(dirty.stderr, /index\.md:1/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
