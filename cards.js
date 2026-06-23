// cards.js - defines all possible cards and a helper to get a random card
// This file is loaded before app.js in index.html

const allCards = [
    { name: 'Messi', rating: 99, pos: 'RW', color: '#ffd700', stats: { pac: 85, sho: 95, pas: 95, dri: 96, def: 35, phy: 65 } },
    { name: 'Ronaldo', rating: 98, pos: 'ST', color: '#ffd700', stats: { pac: 88, sho: 94, pas: 82, dri: 88, def: 34, phy: 78 } },
    { name: 'Mbappé', rating: 97, pos: 'LW', color: '#ffd700', stats: { pac: 98, sho: 90, pas: 84, dri: 93, def: 36, phy: 78 } },
    { name: 'Neymar', rating: 96, pos: 'LW', color: '#ffd700', stats: { pac: 91, sho: 84, pas: 88, dri: 95, def: 32, phy: 58 } },
    { name: 'Haaland', rating: 96, pos: 'ST', color: '#ffd700', stats: { pac: 89, sho: 94, pas: 66, dri: 80, def: 45, phy: 88 } },
    { name: 'De Bruyne', rating: 95, pos: 'CM', color: '#ffd700', stats: { pac: 74, sho: 85, pas: 94, dri: 87, def: 65, phy: 78 } },
    { name: 'Zidane', rating: 96, pos: 'CAM', color: '#e8e8e8', stats: { pac: 82, sho: 86, pas: 96, dri: 95, def: 75, phy: 86 } },
    { name: 'Pelé', rating: 99, pos: 'CF', color: '#e8e8e8', stats: { pac: 95, sho: 96, pas: 93, dri: 96, def: 60, phy: 76 } },
    { name: 'Vinícius Jr', rating: 95, pos: 'LW', color: '#ffd700', stats: { pac: 96, sho: 84, pas: 82, dri: 95, def: 30, phy: 68 } },
    { name: 'Bellingham', rating: 95, pos: 'CM', color: '#ffd700', stats: { pac: 84, sho: 85, pas: 88, dri: 90, def: 80, phy: 85 } },
    { name: 'Salah', rating: 94, pos: 'RW', color: '#ffd700', stats: { pac: 91, sho: 88, pas: 84, dri: 90, def: 45, phy: 76 } },
    { name: 'Son', rating: 93, pos: 'LW', color: '#ffd700', stats: { pac: 89, sho: 89, pas: 83, dri: 87, def: 42, phy: 71 } },
    { name: 'Ronaldinho', rating: 94, pos: 'LW', color: '#e8e8e8', stats: { pac: 91, sho: 88, pas: 91, dri: 96, def: 38, phy: 79 } },
    { name: 'R9 Ronaldo', rating: 96, pos: 'ST', color: '#e8e8e8', stats: { pac: 95, sho: 95, pas: 80, dri: 95, def: 40, phy: 78 } },
    { name: 'Maldini', rating: 94, pos: 'CB', color: '#e8e8e8', stats: { pac: 85, sho: 50, pas: 75, dri: 72, def: 96, phy: 83 } },
    { name: 'Yashin', rating: 94, pos: 'GK', color: '#e8e8e8', stats: { pac: 94, sho: 93, pas: 85, dri: 95, def: 60, phy: 90 } },
    { name: 'Lewandowski', rating: 93, pos: 'ST', color: '#ffd700', stats: { pac: 76, sho: 93, pas: 80, dri: 84, def: 44, phy: 84 } },
    { name: 'Rashford', rating: 90, pos: 'LW', color: '#2a2a2a', stats: { pac: 92, sho: 86, pas: 81, dri: 85, def: 41, phy: 75 } },
    { name: 'Van Dijk', rating: 94, pos: 'CB', color: '#ffd700', stats: { pac: 80, sho: 60, pas: 73, dri: 74, def: 95, phy: 88 } }
];

function getRandomCard() {
    return allCards[Math.floor(Math.random() * allCards.length)];
}
