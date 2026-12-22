'use client'
import { useLanguage } from "@/contexts/LanguageContext"

export default function Home() {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="w-full bg-gray-100 px-4 md:px-56 py-4">
          <h1 className="text-4xl font-bold">{t('home.title')}</h1>
        </div>
        <div className="container mx-auto px-4 md:px-6 py-8 max-w-5xl">
          <div className="space-y-4">
            <p className="text-2xl font-semibold leading-relaxed">
              {t('home.description')}
            </p>
            <p className="text-lg leading-relaxed">
              {t('home.additional')}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

