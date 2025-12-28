// 1. Configuración del Lienzo (Canvas)
const width = 1584; // Ancho oficial LinkedIn
const height = 396; // Alto oficial LinkedIn
const canvas = document.createElement('canvas');
canvas.width = width;
canvas.height = height;
const ctx = canvas.getContext('2d');

// 2. Fondo "Dark Mode" (Azul Profundo Tech)
// Crear degradado
const gradient = ctx.createLinearGradient(0, 0, width, height);
gradient.addColorStop(0, '#0F172A'); // Slate 900
gradient.addColorStop(1, '#1E293B'); // Slate 800
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, width, height);

// Añadir una malla sutil (Grid Tech)
ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
ctx.lineWidth = 1;
const gridSize = 40;
for (let x = 0; x < width; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
}

// 3. Tipografía y Textos (Alineados a la derecha)
const rightMargin = 100; // Margen derecho

// Título: FINANZAS + CÓDIGO
ctx.textAlign = 'right';
ctx.fillStyle = '#FFFFFF';
ctx.font = 'bold 80px sans-serif'; // Fuente grande y sólida
ctx.fillText('FINANZAS + CÓDIGO', width - rightMargin, 150);

// Subtítulo: Building SaaS...
ctx.fillStyle = '#94A3B8'; // Slate 400 (Gris claro)
ctx.font = '30px sans-serif';
ctx.fillText('SaaS Product Architect & Finance Expert', width - rightMargin, 200);

ctx.fillStyle = '#64748B'; // Slate 500 (Gris más oscuro)
ctx.font = '24px monospace'; // Fuente monoespaciada para el toque "Code"
ctx.fillText('< Building Solutions with Next.js, Python & AI />', width - rightMargin, 240);

// 4. Dibujar "Iconos" simulados (Círculos minimalistas representando el stack)
// Nota: Dibujar logos reales con canvas puro es complejo sin cargar imágenes externas.
// Aquí simulamos los nodos del stack.

const iconColors = ['#FFD43B', '#42A5F5', '#000000', '#61DAFB', '#3ECF8E']; // Python, Flutter, Next, React, Supabase
const iconLabels = ['PY', 'FL', 'NX', 'RC', 'SB'];
const startX = width - rightMargin;
const circleRadius = 25;
const gap = 70;

// Loop para dibujar los nodos del stack
for (let i = 0; i < iconColors.length; i++) {
    const xPos = startX - ((iconColors.length - 1 - i) * gap); // Alineando hacia la izquierda desde el margen
    
    // Círculo exterior
    ctx.beginPath();
    ctx.arc(xPos, 320, circleRadius, 0, 2 * Math.PI);
    ctx.fillStyle = iconColors[i];
    ctx.fill();
    
    // Borde blanco sutil
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.stroke();

    // Texto dentro del icono
    ctx.fillStyle = (i === 0 || i === 4) ? '#000' : '#FFF'; // Contraste para texto
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(iconLabels[i], xPos, 320);
}

// 5. Generar y Descargar la Imagen
const imageURL = canvas.toDataURL('image/png');
const link = document.createElement('a');
link.download = 'banner-linkedin-gerson.png';
link.href = imageURL;
document.body.appendChild(link);
link.click();
document.body.removeChild(link);

console.log("%c ¡Banner generado con éxito! 🚀", "color: #3ECF8E; font-size: 20px; font-weight: bold;");
