// Doorward mark: an arched door with a forward chevron – care that moves toward the door.
export default function BrandMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Doorward">
      <path d="M28 108V50a32 32 0 0 1 64 0v58z" fill="#E8532B" />
      <path d="M51 58l17 17-17 17" fill="none" stroke="#FFF7EA" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="81" cy="80" r="3.6" fill="#FFD54A" />
    </svg>
  );
}
