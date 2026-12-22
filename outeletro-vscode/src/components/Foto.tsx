export function Foto({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center overflow-hidden bg-stone-100 ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="size-full object-contain" />
    </div>
  )
}
