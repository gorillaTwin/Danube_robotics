"use client"
import { useLanguage } from "@/contexts/LanguageContext"

const rows = ["type", "size", "drive", "battery", "power", "cable", "area", "nav", "status"]

export default function SpecificationsPage() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="w-full bg-gray-100 px-4 md:px-56 py-4">
          <h1 className="text-4xl font-bold">{t("spec.title")}</h1>
        </div>
        <div className="container mx-auto px-6 py-8 max-w-5xl">
          <h2 className="text-2xl font-semibold">KILO</h2>
          <p className="mt-2 text-lg leading-relaxed text-gray-700">{t("spec.intro")}</p>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start">
            <figure>
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                <img src="/kilo-concept.jpg" alt={t("spec.caption")} className="w-full h-full object-cover" />
              </div>
              <figcaption className="mt-3 text-base text-gray-600">{t("spec.caption")}</figcaption>
            </figure>
            <dl className="divide-y divide-gray-200 border-y border-gray-200">
              {rows.map((r) => (
                <div key={r} className="grid grid-cols-5 gap-4 py-3">
                  <dt className="col-span-2 font-semibold">{t(`spec.row.${r}.label`)}</dt>
                  <dd className="col-span-3 text-gray-800">{t(`spec.row.${r}.value`)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </main>
    </div>
  )
}
