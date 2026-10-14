"use client"
import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"

// Easy-to-update references
const VIDEO_ID = "PAWecSMbzCY"
const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`
const THUMBNAIL_URL = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg` // YouTube's own thumbnail for this video
const THUMBNAIL_FALLBACK = "/unyap/unyap-video-frame.png" // frame from the video, used only if the YouTube thumbnail fails to load
const LOGO_SRC = "/unyap/unyap-logo.png" // official UNYAP logo (unmodified)

export default function UnyapVideoCard() {
  const [thumb, setThumb] = useState(THUMBNAIL_URL)
  const imgRef = useRef<HTMLImageElement>(null)

  // If the image failed before React hydrated, onError never fires, so check once on mount.
  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setThumb(THUMBNAIL_FALLBACK)
  }, [])

  return (
    <a
      href={VIDEO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Watch my UNYAP application video on YouTube (opens in a new tab)"
      className="group block max-w-xl"
    >
      <div className="relative aspect-video overflow-hidden rounded-lg border border-border bg-ink shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imgRef}
          src={thumb}
          alt="Thumbnail of my UNYAP application video"
          loading="lazy"
          onError={() => thumb !== THUMBNAIL_FALLBACK && setThumb(THUMBNAIL_FALLBACK)}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-200" />

        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex items-center justify-center w-14 h-14 rounded-full bg-accent text-ink shadow-md">
            <Play size={22} fill="currentColor" aria-hidden="true" />
          </span>
        </span>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={LOGO_SRC}
          alt="United Nations Youth Advisory Panel logo"
          className="absolute left-3 top-3 w-32 sm:w-40 aspect-[16/5] object-cover rounded-md border border-white/20 shadow-md"
        />
      </div>
      <p className="mt-2 text-sm text-muted group-hover:text-ink transition-colors duration-200">
        Watch the UNYAP application video on YouTube ↗
      </p>
    </a>
  )
}
