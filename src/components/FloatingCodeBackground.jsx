// All fragment data is computed once at module level — pure, not during render
const CODE_FRAGMENTS = [
  '<div>', '</div>', 'function init()', 'return true;',
  '010101', '101010', 'React.Fragment', '0xFA2C',
  'SYS_READY', 'MEMORY_OK', 'kernel_panic', 'NULL',
  '{ }', '[ ]', '=>', 'import *', 'const var',
  'while(true)', 'await fetch()', 'resolve()',
];

// Pre-generate all random values at module load time to satisfy purity rules
const FRAGMENTS = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  text: CODE_FRAGMENTS[Math.floor(Math.random() * CODE_FRAGMENTS.length)],
  left: Math.random() * 100 + '%',
  duration: Math.random() * 20 + 15,
  delay: Math.random() * -30,
  opacity: Math.random() * 0.15 + 0.05,
  fontSize: Math.random() * 10 + 10 + 'px',
  blur: Math.random() * 2 + 'px',
}));

export default function FloatingCodeBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#020202]">
      {FRAGMENTS.map((frag) => (
        <div
          key={frag.id}
          className="absolute text-[#39ff14] whitespace-nowrap"
          style={{
            left: frag.left,
            opacity: frag.opacity,
            fontSize: frag.fontSize,
            filter: `blur(${frag.blur})`,
            fontFamily: 'monospace',
            animation: `floatUp ${frag.duration}s ${frag.delay}s linear infinite`,
          }}
        >
          {frag.text}
        </div>
      ))}
    </div>
  );
}
