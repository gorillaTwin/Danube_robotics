"use client"
import type { SyntheticEvent } from "react"
import { useLanguage } from "@/contexts/LanguageContext"

// The first frame of the clip is black, so playback always starts just after it.
const CLIP_START = 0.1

export function SimulationWindow() {
  const { t } = useLanguage()

  const skipBlackFrame = (event: SyntheticEvent<HTMLVideoElement>) => {
    event.currentTarget.currentTime = CLIP_START
  }

  const replay = (event: SyntheticEvent<HTMLVideoElement>) => {
    event.currentTarget.currentTime = CLIP_START
    event.currentTarget.play().catch(() => {})
  }

  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-gray-300 bg-white shadow-xl">
        <div className="flex items-center gap-2 border-b border-gray-200 bg-gray-100 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
          <span className="ml-3 text-sm font-medium text-gray-600">{t("serving.sim.title")}</span>
        </div>
        <video
          src="/serving-simulation.mp4"
          poster="/serving-simulation.jpg"
          aria-label={t("serving.sim.caption")}
          autoPlay
          muted
          playsInline
          preload="metadata"
          onLoadedMetadata={skipBlackFrame}
          onEnded={replay}
          className="block aspect-[2/1] w-full bg-gray-200 object-cover"
        />
      </div>
      <figcaption className="mt-4 text-base text-gray-600">{t("serving.sim.caption")}</figcaption>
    </figure>
  )
}
