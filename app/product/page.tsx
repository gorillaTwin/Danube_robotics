"use client"
import Link from "next/link"
import { SimulationWindow } from "@/components/simulation-window"
import { useLanguage } from "@/contexts/LanguageContext"

export default function ProductPage() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="w-full bg-gray-100 px-4 md:px-56 py-4">
          <h1 className="text-4xl font-bold">{t("product.title")}</h1>
        </div>
        <div className="container mx-auto px-6 py-8 max-w-5xl">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">{t("product.description")}</p>

            {/* Image Section */}
            <div className="my-12">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                <img
                  src="/kilo-driving.jpg"
                  alt={t("product.image.caption")}
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="mt-4 text-xl font-semibold">{t("product.image.caption")}</h2>
            </div>

            <p className="text-lg leading-relaxed">{t("product.additional")}</p>
          </div>

          <section className="mt-16 space-y-6 border-t border-gray-200 pt-12">
            <h2 className="text-3xl font-bold">{t("serving.title")}</h2>
            <p className="text-lg leading-relaxed">{t("serving.description")}</p>
            <SimulationWindow />
            <figure>
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                <img
                  src="/serving-robot-cafe.jpg"
                  alt={t("serving.caption")}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-4 text-xl font-semibold">{t("serving.caption")}</figcaption>
            </figure>
            <p className="text-lg leading-relaxed">
              {t("serving.pilot")}{" "}
              <Link href="/contact" className="font-semibold underline underline-offset-4">
                {t("serving.contact")}
              </Link>
            </p>
            <p className="text-base text-gray-600">{t("serving.note")}</p>
          </section>
        </div>
      </main>
    </div>
  )
}

