# 스킬 관리

Skill Bridge를 사용하는 프로젝트와 중앙 라이브러리 사이에서 스킬을 가져오고, 복사하고, 업데이트할 때 쓰는 스킬입니다.

[카탈로그에서 에이전트와 설치할 스킬 선택하기](https://sungreong.github.io/agent-skills/?group=tooling)

| 스킬 | 하는 일 |
| --- | --- |
| [`skill-manager`](skill-manager/SKILL.md) | Skill Bridge 그룹, 프리셋, 프로젝트에 설치한 스킬을 관리합니다. |

## Codex에 그룹 전체 설치

```powershell
npx skills add https://github.com/sungreong/agent-skills/tree/main/skills/tooling --skill '*' -a codex
```
