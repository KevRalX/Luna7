// ... (previous code remains the same until the end)

// Add these new functions:
function saveToLocalStorage() {
  localStorage.setItem('debateTeams', JSON.stringify(teams));
  localStorage.setItem('debateRounds', JSON.stringify(rounds));
}

function loadFromLocalStorage() {
  const savedTeams = localStorage.getItem('debateTeams');
  const savedRounds = localStorage.getItem('debateRounds');
  
  if (savedTeams) teams = JSON.parse(savedTeams);
  if (savedRounds) rounds = JSON.parse(savedRounds);
  
  updateDropdowns();
  updateRoundDropdown();
  updateLeaderboard();
}

// Update event listeners to save data:
teamForm.addEventListener('submit', (e) => {
  // ... (existing code)
  saveToLocalStorage();
});

roundForm.addEventListener('submit', (e) => {
  // ... (existing code)
  saveToLocalStorage();
});

scoreForm.addEventListener('submit', (e) => {
  // ... (existing code)
  saveToLocalStorage();
});

// Load data on startup
window.addEventListener('load', loadFromLocalStorage);

// Clear data button (optional)
document.getElementById('clearData')?.addEventListener('click', () => {
  if (confirm("Clear ALL data?")) {
    localStorage.clear();
    teams = [];
    rounds = [];
    updateDropdowns();
    updateRoundDropdown();
    updateLeaderboard();
  }
});