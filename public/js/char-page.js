const profileImage = document.getElementById('profileImage');
const profileName = document.getElementById('profileName');
const profilerole = document.getElementById('profilerole');
const profileDescription = document.getElementById('profileDescription');
const profileStats = document.getElementById('profileStats');

// Each field is read from the character's entry in characters.json.
const STAT_FIELDS = ['allies', 'enemies', 'seasons'];

import json_data from '../../api/characters.json' with {type: "json"};
const defaultObj = {
    name: "PROFILY UNKNOWNY",
    role: undefined,
    desc: "A description was not set for this profile.",
    image: "../../imgs/profily.png",
}; 
let currentCharacter = defaultObj;

function go2link() {
    window.open("https://battlefordreamisland.fandom.com/wiki/" + currentCharacter.name, '_blank');
}
window.go2link = go2link;

function renderStats(obj) {
    profileStats.replaceChildren();

    STAT_FIELDS.forEach((key) => {
        const raw = obj[key];
        const values = (Array.isArray(raw) ? raw : [raw])
            .filter((v) => v !== undefined && v !== null && String(v).trim() !== '');

        const card = document.createElement('div');
        card.className = 'stat-item relationship-item';

        const labelEl = document.createElement('span');
        labelEl.className = 'stat-label';
        labelEl.textContent = key.charAt(0).toUpperCase() + key.slice(1);

        const list = document.createElement('ul');
        list.className = 'relationship-list';
        if (values.length === 0) {
            const empty = document.createElement('li');
            empty.className = 'relationship-empty';
            empty.textContent = 'Not listed yet';
            list.append(empty);
        } else {
            values.forEach((v) => {
                const li = document.createElement('li');
                li.textContent = v;
                list.append(li);
            });
        }

        card.append(labelEl, list);
        profileStats.append(card);
    });
}

function setProfily(obj){
    currentCharacter = obj;
    profileName.innerHTML = obj.name;
    profilerole.innerHTML = obj.role || obj.role || '';
    profileDescription.innerHTML = obj.desc;
    profileImage.setAttribute("src", obj.image);
    profileImage.setAttribute("alt", obj.name);
    renderStats(obj);
}

(()=>{
    const urlParams = new URLSearchParams(window.location.search);
    let rawKey = urlParams.get('char');
    const jsonKeys = Object.keys(json_data.things2search);
    // Character keys omit spaces, underscores, and hyphens.
    const lowered = rawKey ? rawKey.trim().toLowerCase().replace(/[\s\W]+/g, '') : null;
    const searchKey = lowered == "8ball" ? lowered : lowered.replace(/[\d]+/g, '');

    if (searchKey && jsonKeys.includes(searchKey)) {
        setProfily(json_data.things2search[searchKey]);
    } else {
        window.location.href = `whoopsie.html?char=${encodeURIComponent(searchKey || 'unknown')}`;
    }
})();
