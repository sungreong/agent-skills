# Sungreong's Agent Skills

문서 작업과 스킬 관리를 위한 Codex 스킬 모음입니다. 프로젝트에서 필요한 그룹 전체를 설치하거나, 그룹 안에서 원하는 스킬만 골라 설치할 수 있습니다.

## 그룹별 설치

[스킬 카탈로그에서 에이전트와 설치할 스킬 선택하기](https://sungreong.github.io/agent-skills/)

| 그룹 | 포함된 스킬 |
| --- | --- |
| [문서 작업](skills/documentation/) | `markdown-manager`, `markdown-writer` |
| [스킬 관리](skills/tooling/) | `skill-manager` |

각 그룹 페이지에서 스킬 설명과 그룹 전체 설치 명령을 확인할 수 있습니다. 설치 명령은 Node.js와 npm을 사용할 수 있는 터미널에서, 설치할 프로젝트 폴더로 이동한 뒤 실행하세요.

## 직접 설치

원하는 스킬 이름을 `--skill`에 지정하세요.

```powershell
npx skills add sungreong/agent-skills --skill markdown-writer -a codex
```

전체 배포 스킬을 설치하려면 `--skill '*'`를 사용하세요. 설치할 에이전트는 `-a`로, 사용자 전체 범위는 `-g`로 지정합니다. [Skills CLI 설치 옵션](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add)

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

새 스킬은 `skills/<그룹>/<스킬이름>/`에 추가하고, `SKILL.md` 및 스킬이 사용하는 파일을 같은 폴더에 둡니다. 카탈로그는 그룹 README의 제목과 소개 문단, 각 `SKILL.md`의 이름과 설명에서 생성됩니다. [저장소 관리 스킬](.agents/skills/agent-skills-maintainer/SKILL.md)로 원본 변경을 반영하거나 그룹과 설치 문서를 검증할 수 있습니다.

로컬에서 설치 목록을 확인하려면 이 저장소의 루트에서 실행하세요.

```powershell
npx skills add . --list
npx skills add ./skills/documentation --list
npx skills add ./skills/tooling --list
```
