// Game State

const state = {
    managerName: '',
    coins: 0,
    gems: 0,
    squad: []
};
// UI Elements
const screens = {
    landing: document.getElementById('landing-screen'),
    dashboard: document.getElementById('game-dashboard')
};

const modal = document.getElementById('auth-modal');

// Navigation
function showRegistration() {
    modal.classList.add('active');
}

function handleRegistration() {
    const nameInput = document.getElementById('manager-name');
    if (!nameInput.value) {
        alert("Please enter a Manager Name!");
        return;
    }

    state.managerName = nameInput.value;
    document.getElementById('display-name').innerText = state.managerName;
    
    // Switch screens
    modal.classList.remove('active');
    screens.landing.classList.remove('active');
    screens.dashboard.classList.add('active');

    // Grant Registration Bonus
    animateNumbers('coin-count', 0, 999999, 2000);
    animateNumbers('gem-count', 0, 500, 1000);
    state.coins = 999999;
    state.gems = 500;
    // Persist initial state
    saveState();
}

// Auto Login
window.onload = () => {
    loadState();
    document.getElementById('display-name').innerText = state.managerName || 'Guest';
    document.getElementById('coin-count').innerText = state.coins.toLocaleString();
    document.getElementById('gem-count').innerText = state.gems.toLocaleString();
    renderSquad();
};

function animateNumbers(id, start, end, duration) {
    const obj = document.getElementById(id);
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString();
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Pack Opening Logic
const legendaryPlayers = [
    { name: 'Messi', rating: 99, pos: 'RW', color: '#ffd700', stats: { pac: 85, sho: 95, pas: 95, dri: 96, def: 35, phy: 65 } },
    { name: 'Ronaldo', rating: 98, pos: 'ST', color: '#ffd700', stats: { pac: 88, sho: 94, pas: 82, dri: 88, def: 34, phy: 78 } },
    { name: 'Mbappé', rating: 97, pos: 'LW', color: '#ffd700', stats: { pac: 98, sho: 90, pas: 84, dri: 93, def: 36, phy: 78 } },
    { name: 'Neymar', rating: 96, pos: 'LW', color: '#ffd700', stats: { pac: 91, sho: 84, pas: 88, dri: 95, def: 32, phy: 58 } },
    { name: 'Haaland', rating: 96, pos: 'ST', color: '#ffd700', stats: { pac: 89, sho: 94, pas: 66, dri: 80, def: 45, phy: 88 } },
    { name: 'De Bruyne', rating: 95, pos: 'CM', color: '#ffd700', stats: { pac: 74, sho: 85, pas: 94, dri: 87, def: 65, phy: 78 } },
    { name: 'Zidane', rating: 96, pos: 'CAM', color: '#e8e8e8', stats: { pac: 82, sho: 86, pas: 96, dri: 95, def: 75, phy: 86 } }, // Icon white
    { name: 'Pelé', rating: 99, pos: 'CF', color: '#e8e8e8', stats: { pac: 95, sho: 96, pas: 93, dri: 96, def: 60, phy: 76 } }, // Icon white
    { name: 'Vinícius Jr', rating: 95, pos: 'LW', color: '#ffd700', stats: { pac: 96, sho: 84, pas: 82, dri: 95, def: 30, phy: 68 } },
    { name: 'Bellingham', rating: 95, pos: 'CM', color: '#ffd700', stats: { pac: 84, sho: 85, pas: 88, dri: 90, def: 80, phy: 85 } },
    { name: 'Salah', rating: 94, pos: 'RW', color: '#ffd700', stats: { pac: 91, sho: 88, pas: 84, dri: 90, def: 45, phy: 76 } },
    { name: 'Son', rating: 93, pos: 'LW', color: '#ffd700', stats: { pac: 89, sho: 89, pas: 83, dri: 87, def: 42, phy: 71 } },
    { name: 'Ronaldinho', rating: 94, pos: 'LW', color: '#e8e8e8', stats: { pac: 91, sho: 88, pas: 91, dri: 96, def: 38, phy: 79 } }, // Icon
    { name: 'R9 Ronaldo', rating: 96, pos: 'ST', color: '#e8e8e8', stats: { pac: 95, sho: 95, pas: 80, dri: 95, def: 40, phy: 78 } }, // Icon
    { name: 'Maldini', rating: 94, pos: 'CB', color: '#e8e8e8', stats: { pac: 85, sho: 50, pas: 75, dri: 72, def: 96, phy: 83 } }, // Icon
    { name: 'Yashin', rating: 94, pos: 'GK', color: '#e8e8e8', stats: { pac: 94, sho: 93, pas: 85, dri: 95, def: 60, phy: 90 } }, // Icon (using diving/reflexes as pac/dri)
    { name: 'Lewandowski', rating: 93, pos: 'ST', color: '#ffd700', stats: { pac: 76, sho: 93, pas: 80, dri: 84, def: 44, phy: 84 } },
    { name: 'Rashford', rating: 90, pos: 'LW', color: '#2a2a2a', stats: { pac: 92, sho: 86, pas: 81, dri: 85, def: 41, phy: 75 } }, // Inform Black
    { name: 'Van Dijk', rating: 94, pos: 'CB', color: '#ffd700', stats: { pac: 80, sho: 60, pas: 73, dri: 74, def: 95, phy: 88 } }
];

function openPackModal() {
    if (state.coins < 100000) {
        alert('Not enough coins!');
        return;
    }
    const modal = document.getElementById('pack-modal');
    modal.classList.add('active');
    // Simulate pack opening animation delay
    setTimeout(() => {
        // Generate a random card using helper from cards.js
        const card = getRandomCard();
        state.squad.push(card);
        state.coins -= 100000;
        document.getElementById('coin-count').innerText = state.coins.toLocaleString();
        // Show result card in modal
        const resultDiv = document.getElementById('pack-result');
        resultDiv.innerHTML = `
            <div class="player-card" style="background:${card.color};">
                <div class="card-inner">
                    <div class="rating">${card.rating}</div>
                    <div class="pos">${card.pos}</div>
                    <div class="name">${card.name}</div>
                </div>
            </div>`;
        renderSquad();
        saveState();
    }, 800);
}

function closePackModal() {
    const modal = document.getElementById('pack-modal');
    modal.classList.remove('active');
}

function resetPack() {
    if (state.coins < 100000) {
        alert("Not enough coins!");
        return;
    }
    document.getElementById('pack-section').style.display = 'flex';
    document.getElementById('squad-view').style.display = 'none';
    
    const pack = document.querySelector('.legendary-pack');
    pack.style.transition = 'none';
    pack.style.transform = 'scale(1) rotate(0deg)';
    pack.style.opacity = '1';
    
    // trigger reflow
    void pack.offsetWidth;
    pack.style.transition = 'all 0.5s ease';
}

function renderSquad() {
    const grid = document.getElementById('player-grid');
    grid.innerHTML = '';
    
    state.squad.forEach((player, index) => {
        const card = document.createElement('div');
        card.className = 'eafc-card';
        card.innerHTML = `
            <div class="eafc-top">
                <div class="eafc-stats-left">
                    <span class="eafc-rating">${player.rating}</span>
                    <span class="eafc-pos">${player.pos}</span>
                    <div class="eafc-flag"></div>
                    <div class="eafc-club"></div>
                </div>
                <div class="eafc-portrait"></div>
            </div>
            <div class="eafc-bottom">
                <div class="eafc-name">${player.name}</div>
                <div class="eafc-stats-grid">
                    <div class="eafc-stat-row"><span class="eafc-stat-val">${player.stats.pac}</span> <span class="eafc-stat-lbl">PAC</span></div>
                    <div class="eafc-stat-row"><span class="eafc-stat-val">${player.stats.dri}</span> <span class="eafc-stat-lbl">DRI</span></div>
                    <div class="eafc-stat-row"><span class="eafc-stat-val">${player.stats.sho}</span> <span class="eafc-stat-lbl">SHO</span></div>
                    <div class="eafc-stat-row"><span class="eafc-stat-val">${player.stats.def}</span> <span class="eafc-stat-lbl">DEF</span></div>
                    <div class="eafc-stat-row"><span class="eafc-stat-val">${player.stats.pas}</span> <span class="eafc-stat-lbl">PAS</span></div>
                    <div class="eafc-stat-row"><span class="eafc-stat-val">${player.stats.phy}</span> <span class="eafc-stat-lbl">PHY</span></div>

                </div>
            </div>
        `;
        card.onclick = () => openPlayerModal(index);
        grid.appendChild(card);
    });
}

function openPlayerModal(index) {
    const player = state.squad[index];
    document.getElementById('modal-player-name').innerText = player.name + ' - ' + player.rating;
    document.getElementById('stat-pac').innerText = player.stats.pac;
    document.getElementById('stat-sho').innerText = player.stats.sho;
    document.getElementById('stat-pas').innerText = player.stats.pas;
    document.getElementById('stat-dri').innerText = player.stats.dri;
    document.getElementById('stat-def').innerText = player.stats.def;
    document.getElementById('stat-phy').innerText = player.stats.phy;
    
    document.getElementById('player-modal').classList.add('active');
}

function closePlayerModal(event) {
    if (event && event.target.id !== 'player-modal') return;
    document.getElementById('player-modal').classList.remove('active');
}

function showGameModeModal() {
    document.getElementById('game-mode-modal').classList.add('active');
}

function closeGameModeModal() {
    document.getElementById('game-mode-modal').classList.remove('active');
}

// New Modals Logic
function openProfileModal() {
    document.getElementById('profile-name').innerText = state.managerName || 'Manager';
    document.getElementById('profile-coins').innerText = state.coins.toLocaleString();
    document.getElementById('profile-gems').innerText = state.gems.toLocaleString();
    document.getElementById('profile-squad-size').innerText = state.squad.length;
    document.getElementById('profile-modal').classList.add('active');
}

function closeProfileModal(event) {
    if (event && event.target.id !== 'profile-modal') return;
    document.getElementById('profile-modal').classList.remove('active');
}

function openSettingsModal() {
    document.getElementById('settings-modal').classList.add('active');
}

function closeSettingsModal(event) {
    if (event && event.target.id !== 'settings-modal') return;
    document.getElementById('settings-modal').classList.remove('active');
}

function openDevModal() {
    document.getElementById('dev-modal').classList.add('active');
}

function closeDevModal(event) {
    if (event && event.target.id !== 'dev-modal') return;
    document.getElementById('dev-modal').classList.remove('active');
}

let soundEnabled = true;
function toggleSound() {
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('toggle-sound-btn');
    btn.innerText = soundEnabled ? 'On' : 'Off';
    btn.style.background = soundEnabled ? '' : '#555';
    btn.style.boxShadow = soundEnabled ? '' : 'none';
}

let musicEnabled = true;
const bgMusic = document.getElementById('bg-music');

// Start music on first interaction (browsers block autoplay without interaction)
document.body.addEventListener('click', () => {
    if (musicEnabled && bgMusic && bgMusic.paused) {
        bgMusic.play().catch(e => console.log("Audio play blocked: " + e));
    }
}, { once: true });

function toggleMusic() {
    musicEnabled = !musicEnabled;
    const btn = document.getElementById('toggle-music-btn');
    btn.innerText = musicEnabled ? 'On' : 'Off';
    btn.style.background = musicEnabled ? '' : '#555';
    btn.style.boxShadow = musicEnabled ? '' : 'none';
    
    if (bgMusic) {
        if (musicEnabled) {
            bgMusic.play().catch(e => console.log(e));
        } else {
            bgMusic.pause();
        }
    }
}

async function startMiniGame(mode) {
    document.body.classList.add('no-scroll');
    closeGameModeModal();
    screens.dashboard.classList.remove('active');
    document.getElementById('mini-game-screen').classList.add('active');
    
    try {
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            await elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            await elem.webkitRequestFullscreen();
        }
        
        if (screen.orientation && screen.orientation.lock) {
            await screen.orientation.lock('landscape');
        }
    } catch (err) {
        console.log("Orientation lock failed:", err);
    }

    if (typeof initGame === 'function') {
        initGame(mode);
    }
}

async function exitMiniGame() {
    document.body.classList.remove('no-scroll');
    document.getElementById('mini-game-screen').classList.remove('active');
    screens.dashboard.classList.add('active');
    
    try {
        if (document.exitFullscreen) {
            await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            await document.webkitExitFullscreen();
        }
        if (screen.orientation && screen.orientation.unlock) {
            screen.orientation.unlock();
        }
    } catch (err) {
        console.log(err);
    }
}

