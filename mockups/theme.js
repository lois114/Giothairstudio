// Charte Giot Hair Studio : vert olive + beige
// Les noms de couleurs (clay, brass…) sont gardés pour ne pas réécrire les maquettes.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        cream: '#ECE6DC',   // beige du logo
        paper: '#F6F2EB',
        sand: '#E2DACD',
        ink: '#1F2119',     // presque noir, teinté olive
        ink2: '#2A2C22',
        muted: '#6A665B',
        clay: '#5F602C',    // vert olive du logo (accent)
        claydark: '#4A4B22',
        brass: '#B5B07A',   // olive clair, pour l'accent sur fond sombre
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        script: ['"Mrs Saint Delafield"', 'cursive'],
      },
    },
  },
};

// Logo Giot recréé (en attendant le vrai fichier)
document.addEventListener('DOMContentLoaded', () => {
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap';
  document.head.appendChild(l);
});
