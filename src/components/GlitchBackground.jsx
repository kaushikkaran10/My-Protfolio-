import { useRef, useEffect } from 'react';

// Ported from Framer LetterGlitch — all animation logic lives inside useEffect
export default function GlitchBackground({
  customCharacters = '',
  glitchColors = ['#3D5E37', '#3ADEC0', '#39DB3C', '#00FF41', '#1E6E2D'],
  glitchSpeed = 50,
  centerVignette = false,
  outerVignette = true,
  smooth = true,
  density = 0.05,
}) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const letters = useRef([]);
  const grid = useRef({ columns: 0, rows: 0 });
  const context = useRef(null);
  const lastGlitchTime = useRef(0); // initialised at 0; set to Date.now() inside effect

  const fontSize = 16;
  const charWidth = 10;
  const charHeight = 20;

  const defaultLettersAndSymbols = [
    '1','2','3','4','5','6','7','8','9','0',
    '!','@','#','$','%','^','&','*','(',')',
    '_','+','|','\\','-','=','{','}','[',']',
    ':',';',"'",'"','<','>','?',',','.','/','~','`',
  ];

  const lettersAndSymbols = customCharacters.trim()
    ? [...new Set(customCharacters.split('').filter(c => c.trim() !== ''))]
    : defaultLettersAndSymbols;

  const getRandomChar  = () => lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)];
  const getRandomColor = () => glitchColors[Math.floor(Math.random() * glitchColors.length)];

  const hexToRgb = (hex) => {
    const short = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(short, (_, r, g, b) => r+r+g+g+b+b);
    const res = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return res ? { r: parseInt(res[1],16), g: parseInt(res[2],16), b: parseInt(res[3],16) } : null;
  };

  const interpolateColor = (start, end, factor) => {
    const r = Math.round(start.r + (end.r - start.r) * factor);
    const g = Math.round(start.g + (end.g - start.g) * factor);
    const b = Math.round(start.b + (end.b - start.b) * factor);
    return `rgb(${r},${g},${b})`;
  };

  const initializeLetters = (columns, rows) => {
    grid.current = { columns, rows };
    letters.current = Array.from({ length: columns * rows }, () => ({
      char: getRandomChar(),
      color: getRandomColor(),
      targetColor: getRandomColor(),
      colorProgress: 1,
    }));
  };

  const drawLetters = () => {
    if (!context.current || letters.current.length === 0) return;
    const ctx = context.current;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    ctx.font = `${fontSize}px "Fira Code", monospace`;
    ctx.textBaseline = 'top';
    letters.current.forEach((letter, index) => {
      const x = (index % grid.current.columns) * charWidth;
      const y = Math.floor(index / grid.current.columns) * charHeight;
      ctx.fillStyle = letter.color;
      ctx.fillText(letter.char, x, y);
    });
  };

  const updateLetters = () => {
    const count = Math.max(1, Math.floor(letters.current.length * density));
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(Math.random() * letters.current.length);
      if (!letters.current[idx]) continue;
      letters.current[idx].char = getRandomChar();
      letters.current[idx].targetColor = getRandomColor();
      if (!smooth) {
        letters.current[idx].color = letters.current[idx].targetColor;
        letters.current[idx].colorProgress = 1;
      } else {
        letters.current[idx].colorProgress = 0;
      }
    }
  };

  const handleSmoothTransitions = () => {
    let needsRedraw = false;
    letters.current.forEach(letter => {
      if (letter.colorProgress < 1) {
        letter.colorProgress = Math.min(1, letter.colorProgress + 0.05);
        const s = hexToRgb(letter.color);
        const e = hexToRgb(letter.targetColor);
        if (s && e) { letter.color = interpolateColor(s, e, letter.colorProgress); needsRedraw = true; }
      }
    });
    if (needsRedraw) drawLetters();
  };

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width  = `${w}px`;
    canvas.style.height = `${h}px`;
    if (context.current) context.current.setTransform(dpr, 0, 0, dpr, 0, 0);
    initializeLetters(Math.ceil(w / charWidth), Math.ceil(h / charHeight));
    drawLetters();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    context.current = canvas.getContext('2d');

    // ✅ Date.now() inside effect — safe, not during render
    lastGlitchTime.current = Date.now();

    const animate = () => {
      const now = Date.now(); // ✅ also inside effect, not during render
      if (now - lastGlitchTime.current >= glitchSpeed) {
        updateLetters();
        drawLetters();
        lastGlitchTime.current = now;
      }
      if (smooth) handleSmoothTransitions();
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    let resizeTimeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        cancelAnimationFrame(animationRef.current);
        resizeCanvas();
        animate();
      }, 100);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none w-full h-full bg-[#030303] overflow-hidden flex items-stretch justify-stretch">
      <canvas ref={canvasRef} className="block w-full h-full opacity-40 mix-blend-screen" />
      {outerVignette && <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,rgba(0,0,0,0)_50%,rgba(0,0,0,1)_100%)]" />}
      {centerVignette && <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,rgba(0,0,0,0.8)_0%,rgba(0,0,0,0)_60%)]" />}
    </div>
  );
}
