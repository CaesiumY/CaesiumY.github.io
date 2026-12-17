import assert from "node:assert/strict";
import { test } from "node:test";
import { createProjectsSitemapFilter } from "../src/utils/projectsSitemapFilter.mjs";

const website = "https://example.com";

test("공개 프로젝트 페이지는 후행 슬래시와 관계없이 사이트맵에 남는다", () => {
  const include = createProjectsSitemapFilter({ website, showProjects: true });
  assert.equal(include(`${website}/projects`), true);
  assert.equal(include(`${website}/projects/`), true);
});

test("비공개 프로젝트 페이지는 사이트맵에서 정확한 URL만 제외한다", () => {
  for (const base of [website, `${website}/`, `${website}/blog/`]) {
    const include = createProjectsSitemapFilter({
      website: base,
      showProjects: false,
    });
    const root = base.replace(/\/+$/, "");
    for (const route of ["/projects", "/projects/"]) {
      assert.equal(include(root + route), false, root + route);
    }
    for (const route of ["/tags/projects/", "/projects-archive/", "/about/"]) {
      assert.equal(include(root + route), true, root + route);
    }
  }
});
