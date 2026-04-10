export const DoodleArrow = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10 50 C 30 40, 60 40, 90 50 M 80 40 L 90 50 L 80 60"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-primary/40"
    />
  </svg>
)

export const DoodleStar = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M25 5 L 30 20 L 45 20 L 35 30 L 40 45 L 25 35 L 10 45 L 15 30 L 5 20 L 20 20 Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-yellow-400/60"
    />
  </svg>
)

export const DoodleUnderline = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M5 10 Q 50 15, 100 5 T 195 10"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      className="text-primary/30"
    />
  </svg>
)
