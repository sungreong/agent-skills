# Sungreong's Agent Skills

문서 작업과 스킬 관리를 위한 Codex 스킬 모음입니다. 프로젝트에서 필요한 그룹 전체를 설치하거나, 그룹 안에서 원하는 스킬만 골라 설치할 수 있습니다.

## 스킬 목록

| 그룹 | 스킬 | 하는 일 |
| --- | --- | --- |
| 문서 작업 | [`markdown-manager`](skills/documentation/markdown-manager/SKILL.md) | Markdown 문서를 검색하고 링크, 출처, 변경 영향을 분석합니다. |
| 문서 작업 | [`markdown-writer`](skills/documentation/markdown-writer/SKILL.md) | 보고서, 기술 문서, 발표 자료를 Markdown으로 작성하고 검증합니다. |
| 스킬 관리 | [`skill-manager`](skills/tooling/skill-manager/SKILL.md) | Skill Bridge로 프로젝트와 중앙 라이브러리 사이의 스킬을 관리합니다. |

## 그룹 전체 설치

Node.js와 npm을 사용할 수 있는 터미널에서, 설치할 프로젝트 폴더로 이동한 뒤 원하는 그룹의 명령을 실행하세요. 비공개 저장소에 접근할 수 있는 계정으로 GitHub 인증이 필요합니다.

**문서 작업**

```powershell
npx skills add https://github.com/sungreong/agent-skills/tree/main/skills/documentation --skill '*' -a codex
```

**스킬 관리**

```powershell
npx skills add https://github.com/sungreong/agent-skills/tree/main/skills/tooling --skill '*' -a codex
```

`--skill '*'`는 URL로 지정한 그룹의 스킬 전체를 선택합니다. 모든 Codex 프로젝트에서 사용하려면 명령 끝에 `-g`를 붙이세요. [Skills CLI 설치 옵션](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add)

## 개별 스킬 설치

원하는 스킬 이름을 `--skill`에 지정하세요.

```powershell
npx skills add sungreong/agent-skills --skill markdown-writer -a codex
```

설치 가능한 스킬 이름을 보려면 아래 명령을 실행하세요.

```powershell
npx skills add sungreong/agent-skills --list
```

## 설치한 스킬 업데이트

프로젝트 폴더에서 아래 명령을 실행하면 현재 설치한 프로젝트 스킬의 업데이트를 적용할 수 있습니다. 특정 스킬만 갱신하려면 끝에 스킬 이름을 붙이고, 전역 설치 스킬은 `-p` 대신 `-g`를 사용하세요. [Skills CLI 업데이트 옵션](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-update)

```powershell
npx skills update -p
```

그룹에 새로 추가된 스킬까지 받으려면 해당 그룹의 설치 명령을 다시 실행하세요.

## 저장소 관리

새 스킬은 `skills/<그룹>/<스킬이름>/`에 추가하고, `SKILL.md` 및 스킬이 사용하는 파일을 같은 폴더에 둡니다. [저장소 관리 스킬](.agents/skills/agent-skills-maintainer/SKILL.md)로 원본 변경을 반영하거나 그룹과 설치 문서를 검증할 수 있습니다.

로컬에서 설치 목록을 확인하려면 이 저장소의 루트에서 실행하세요.

```powershell
npx skills add . --list
npx skills add ./skills/documentation --list
npx skills add ./skills/tooling --list
```
