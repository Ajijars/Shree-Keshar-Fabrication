import { ImageIcon } from "lucide-react"

export default function ImagePlaceholder({
  label = "Image",
  sublabel = "Photo unavailable",
  aspect = "aspect-video",
  className = "",
}) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-[#2b1e1a] p-6 text-center text-[#faf7f2] ${aspect} ${className}`}
    >
      <ImageIcon className="h-8 w-8 text-[#d1a34b]/80" />
      <p className="font-display text-base font-semibold text-[#e6c178]">{label}</p>
      <p className="max-w-xs text-xs text-[#cfc2b0]">{sublabel}</p>
    </div>
  )
}
