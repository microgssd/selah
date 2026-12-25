/** The Selah mark: a risen sun with the flared cross cut out of it. */
export default function Mark({ className, size }: { className?: string; size?: number }) {
  return (
    <svg className={`mark ${className ?? ''}`} width={size} height={size} viewBox="60 60 440 440" aria-hidden="true">
      <circle cx="280" cy="280" r="220" fill="var(--sun)" />
      <path d="M253 55H307L294 248H266ZM266 248H294L311 506H249ZM130 194 280 212 430 194V246L280 228 130 246Z" fill="var(--cut)" />
    </svg>
  );
}
