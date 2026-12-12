const repository = 'sungreong/agent-skills';
const githubTree = `https://github.com/${repository}/tree/main/skills`;
const githubBlob = `https://github.com/${repository}/blob/main/skills`;
const installNote = '설치할 프로젝트 폴더의 터미널에서 실행하세요.';
const byId = (id) => document.getElementById(id);
const groupList = byId('group-list');
const skillList = byId('skill-list');
const agent = byId('agent');
const globalScope = byId('global');
const command = byId('command');
const status = byId('copy-status');
const query = new URLSearchParams(location.search);
let group;
let skill;

function updateCommand() {
  const source = skill ? repository : `${githubTree}/${group.id}`;
  const selection = skill ? skill.name : "'*'";
  const scope = globalScope.checked ? ' -g' : '';
  command.textContent = `npx skills add ${source} --skill ${selection} -a ${agent.value}${scope}`;
  status.textContent = installNote;
}

function selectSkill(nextSkill) {
  skill = nextSkill;
  for (const button of skillList.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.value === (skill?.name ?? '')));
  }
  byId('target-title').textContent = skill?.name ?? `${group.title} 그룹 전체`;
  byId('target-description').textContent = skill?.description ?? group.skills.map((item) => item.name).join(', ');
  byId('target-source').href = skill ? `${githubBlob}/${group.id}/${skill.name}/SKILL.md` : `${githubTree}/${group.id}`;
  const url = new URL(location.href);
  url.searchParams.set('group', group.id);
  if (skill) {
    url.searchParams.set('skill', skill.name);
  } else {
    url.searchParams.delete('skill');
  }
  history.replaceState(null, '', url);
  updateCommand();
}

function choice(text, value, callback) {
  const button = document.createElement('button');
  button.type = 'button';
  button.value = value;
  button.textContent = text;
  button.addEventListener('click', callback);
  return button;
}

function selectGroup(nextGroup, initialSkill) {
  group = nextGroup;
  for (const button of groupList.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.value === group.id));
  }
  byId('group-title').textContent = group.title;
  byId('group-description').textContent = group.description;
  byId('group-source').href = `${githubTree}/${group.id}`;
  skillList.replaceChildren(
    choice('그룹 전체', '', () => selectSkill()),
    ...group.skills.map((item) => choice(item.name, item.name, () => selectSkill(item))),
  );
  selectSkill(initialSkill);
}

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(command.textContent);
    status.textContent = '설치 명령을 복사했습니다.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = '선택된 명령을 복사해 주세요.';
  }
}

agent.addEventListener('change', updateCommand);
globalScope.addEventListener('change', updateCommand);
byId('copy').addEventListener('click', copyCommand);

async function showCatalog() {
  const response = await fetch('catalog.json');
  if (!response.ok) throw new Error('Could not fetch catalog.json');
  const groups = await response.json();
  const firstGroup = groups.find((item) => item.id === query.get('group')) ?? groups[0];
  groupList.replaceChildren(...groups.map((item) => choice(item.title, item.id, () => selectGroup(item))));
  selectGroup(firstGroup, firstGroup.skills.find((item) => item.name === query.get('skill')));
  byId('catalog-status').hidden = true;
  byId('catalog').hidden = false;
}

showCatalog().catch(() => {
  byId('catalog-status').textContent = '스킬 목록을 불러오지 못했습니다. 페이지를 새로고침하거나 GitHub 저장소에서 확인하세요.';
});
