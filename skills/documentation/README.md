# 문서 작업

Markdown 문서를 찾고 연결 관계를 확인하거나, 보고서와 기술 문서를 작성할 때 쓰는 스킬입니다.

[카탈로그에서 에이전트와 설치할 스킬 선택하기](https://sungreong.github.io/agent-skills/?group=documentation)

| 스킬 | 하는 일 |
| --- | --- |
| [`markdown-manager`](markdown-manager/SKILL.md) | 문서 검색, 출처 추적, 링크 점검, 수정 영향 분석을 지원합니다. |
| [`markdown-writer`](markdown-writer/SKILL.md) | 보고서, 기술 문서, 발표용 Markdown을 작성하고 검증합니다. |

## Codex에 그룹 전체 설치

```powershell
npx skills add https://github.com/sungreong/agent-skills/tree/main/skills/documentation --skill '*' -a codex
```

개별 설치는 `--skill '*'`의 `'*'`를 원하는 스킬 이름으로 바꾸세요.
