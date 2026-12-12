---
name: agent-skills-maintainer
description: Maintain the sungreong/agent-skills GitHub catalog. Use to compare or sync workspace skill updates, add or move skills across install groups, and verify the README and npx skills add commands.
metadata:
  internal: true
---

# Agent Skills 저장소 관리

이 저장소는 `skills/<그룹>/<스킬이름>/`의 스킬을 배포한다. `documentation`은 문서 작업, `tooling`은 스킬 관리 그룹이다. 이 관리 스킬은 체크아웃에서 사용한다.

## 업데이트 확인과 반영

1. 작업 대상 Git 루트와 `origin`을 확인한다. `self-question`에서 작업하면 배포본은 `agent-skills/`, 원본은 부모의 `.agents/skills/<스킬이름>/`이다. 단독 체크아웃이면 사용자가 지정한 원본을 사용한다. 배포본 직접 편집 요청은 그 체크아웃에서 처리한다.
2. `git status --short`와 기존 변경을 확인한다. 요청한 스킬을 양쪽에서 이름으로 찾고, `git diff --no-index -- <원본 폴더> <배포 폴더>`로 비교한다. 여러 스킬을 요청하면 각 스킬별로 비교한다. 차이가 없으면 파일을 바꾸지 않는다.
3. 확인 요청에는 추가·변경·삭제 후보만 보고한다. 반영 요청에는 확인한 방향으로 해당 스킬의 변경을 적용한다. `SKILL.md`와 함께 실제로 쓰는 스크립트, 참조 문서, 자산을 복사한다. 양쪽에서 편집한 내용은 공통 기준이나 사용자가 지정한 방향으로 비교하고, 덮어쓰게 되는 변경을 확인한다. 원본에서 사라진 파일은 의도적인 삭제인지 확인한 뒤 처리한다.
4. 새 스킬은 기존 그룹 중 적합한 곳에 추가하거나 요청한 그룹을 만든다. 기존 스킬의 이름과 경로는 설치 명령에 쓰인다. 이동·이름 변경 요청은 기존 사용자 명령과 README에 미치는 영향을 확인한다.
5. 그룹이나 설명이 바뀌면 루트 `README.md`의 링크와 해당 그룹의 `README.md`를 수정한다. 각 그룹 README는 첫 H1에 그룹 이름을, 바로 다음 문단에 소개를 둔다. GitHub Pages 카탈로그는 이 정보와 배포 스킬의 `SKILL.md`에서 자동으로 생성된다. 의존성이 달라지면 사용자에게 필요한 설치 조건도 반영한다.

## 검증과 배포

- 각 배포 폴더명과 `SKILL.md`의 `name`이 일치하고 이름이 고유한지 확인한다. 새로 연결한 로컬 문서·스크립트·자산이 배포 폴더 안에 있는지 확인한다.
- 저장소 루트에서 `npx skills add . --list`와 `npx skills add ./skills/<그룹> --list`를 실행한다. 그룹 구조나 번들 파일을 바꿨다면 임시 프로젝트에서 `npx skills add <그룹의 절대경로> --skill '*' -a codex --copy -y`로 설치 결과도 확인한다.
- 카탈로그 변경은 `python site/build.py <출력 폴더>`로 검증한다. 빌드에는 PyYAML이 필요하다. `main`에 푸시하면 GitHub Actions의 Deploy skills catalog가 사이트를 갱신한다.
- 변경한 파일, 설치로 확인한 내용, 처리하지 못한 충돌이나 삭제를 보고한다. 커밋이나 푸시는 사용자 요청 범위에 따라 수행한다.
