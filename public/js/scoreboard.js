const nameTarget = document.querySelector('[data-player-name]');
const params = new URLSearchParams(window.location.search);
const playerName = params.get('name');

if (nameTarget && playerName) {
  // EDUCATIONAL VULNERABILITY: DOM XSS demo for localhost only.
  // User-controlled URL input is written with innerHTML on purpose.
  nameTarget.innerHTML = playerName;
}
