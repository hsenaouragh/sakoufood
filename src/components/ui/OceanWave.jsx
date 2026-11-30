/**
 * OceanWave Component
 * Crisp, lightweight SVG wave dividers for elegant section transitions.
 * Colors strictly align with Sakou Food palette (#0D223F, #0D2137, #00BFA5, #E0F2EF, #FFFFFF).
 */
export const OceanWave = ({
  fill = '#0D223F',
  className = '',
  height = 'h-12 sm:h-16 lg:h-20',
  flip = false,
  opacity = 'opacity-100',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${height} ${className} ${
        flip ? 'rotate-180' : ''
      }`}
    >
      <svg
        className={`relative block w-full h-full ${opacity}`}
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  )
}

/**
 * MarineLineAccent Component
 * Subtle geometric seafood/marine line accent for section headers.
 */
export const MarineLineAccent = ({ className = '', color = '#00BFA5' }) => {
  return (
    <svg
      viewBox="0 0 80 12"
      fill="none"
      className={`h-3 w-20 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 6C15 1 25 11 38 6C51 1 61 11 78 6"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default OceanWave
