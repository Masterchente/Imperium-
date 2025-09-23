import Image from "next/image"

export function ImperiumLogo(
  { className = "w-16 h-16", src = "/imperium-logo.png" }: { className?: string; src?: string }
) {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <div className="relative w-full h-full">
        <Image
          src={src}
          alt="Imperium logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </div>
  )
}
