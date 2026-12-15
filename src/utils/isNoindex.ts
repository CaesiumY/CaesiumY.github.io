/**
 * robots 메타 디렉티브 문자열에 색인 제외(noindex 또는 none)가 포함되었는지 판별한다.
 * 대소문자를 구분하지 않으며 none은 noindex, nofollow와 동등하다.
 */
export function isNoindex(robots: string | undefined): boolean {
  return /noindex|none/i.test(robots ?? "");
}
