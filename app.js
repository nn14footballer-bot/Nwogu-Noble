const themeToggleBtn = document.getElementById('theme-toggle');

// Helper function that updates execution paths for icon state changes
function updateIcon(isDark) {
  if (isDark) {
    themeToggleBtn.className = 'fa-solid fa-sun toggle-btn';
  } else {
    themeToggleBtn.className = 'fa-solid fa-moon toggle-btn';
  }
}

// 1. Initial State Initialization Engine Run
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
  document.body.classList.add('dark-theme');
  updateIcon(true);
} else {
  // Default fallback setup if theme selection is light or null
  updateIcon(false);
}

// 2. Interactive Click Registration Event
themeToggleBtn.addEventListener('click', () => {
  // Toggle the execution class directly onto body element
  const isDarkModeActive = document.body.classList.toggle('dark-theme');
  
  // Persist current state values to background storage data layers
  if (isDarkModeActive) {
    localStorage.setItem('theme', 'dark');
    updateIcon(true);
  } else {
    localStorage.setItem('theme', 'light');
    updateIcon(false);
  }
});

// Navigation Redirection Routine
function goToResume() {
    window.location.href = "resume.html";
}