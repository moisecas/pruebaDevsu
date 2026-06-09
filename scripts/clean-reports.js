const fs = require('fs');
const path = require('path');

// Limpia reportes generados antes de una nueva ejecución local.
// No borra carpetas base para evitar errores si Cypress aún no las creó.
const pathsToClean = [
  path.join(__dirname, '..', 'cypress', 'reports'),
  path.join(__dirname, '..', 'cypress', 'screenshots'),
  path.join(__dirname, '..', 'cypress', 'videos')
];

for (const targetPath of pathsToClean) {
  if (fs.existsSync(targetPath)) {
    fs.rmSync(targetPath, { recursive: true, force: true });
  }
  fs.mkdirSync(targetPath, { recursive: true });
}

console.log('Reportes y evidencias limpiados correctamente.');
