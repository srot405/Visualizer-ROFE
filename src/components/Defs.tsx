// Filtros y gradientes SVG: corteza texturizada, luz coherente, sombra, glow.
export default function Defs() {
  return (
    <defs>
      {/* corteza: iluminada arriba-izquierda */}
      <linearGradient id="barkGrad" x1="0" y1="0" x2="1" y2="0.15">
        <stop offset="0%" stopColor="#8a6244" />
        <stop offset="42%" stopColor="#6b4a34" />
        <stop offset="72%" stopColor="#4a3120" />
        <stop offset="100%" stopColor="#35231a" />
      </linearGradient>

      {/* textura irregular de corteza/bordes */}
      <filter id="barkTex" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.014 0.05" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="5.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      {/* follaje: radiales con luz arriba-izquierda */}
      <radialGradient id="folDone" cx="38%" cy="32%" r="75%">
        <stop offset="0%" stopColor="var(--color-follaje-luz)" />
        <stop offset="55%" stopColor="var(--color-follaje)" />
        <stop offset="100%" stopColor="var(--color-follaje-dark)" />
      </radialGradient>
      <radialGradient id="folCurso" cx="38%" cy="32%" r="75%">
        <stop offset="0%" stopColor="#eaf39a" />
        <stop offset="55%" stopColor="var(--color-curso)" />
        <stop offset="100%" stopColor="#5f7016" />
      </radialGradient>

      {/* fruto ámbar con highlight especular */}
      <radialGradient id="frutoGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ffe1a6" />
        <stop offset="45%" stopColor="var(--color-fruto)" />
        <stop offset="100%" stopColor="#b25a12" />
      </radialGradient>

      {/* suelo */}
      <radialGradient id="sueloGrad" cx="50%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#213326" />
        <stop offset="100%" stopColor="#0a130d" stopOpacity="0" />
      </radialGradient>

      <filter id="glowSoft" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>

      <filter id="sombraArbol" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>
  )
}
