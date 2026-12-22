'use client'

import { useLanguage } from "@/contexts/LanguageContext"

export default function SoftwarePage() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <div className="w-full bg-gray-100 px-4 md:px-56 py-4">
          <h1 className="text-4xl font-bold">{t('software.title')}</h1>
        </div>
        <div className="container mx-auto px-4 md:px-6 py-8 max-w-5xl">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              {t('software.description')}
            </p>
            
            {/* Image Section */}
            <figure className="my-8 md:my-12">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                <img
                  src="/kilo-navigation.jpg"
                  alt={t('software.video.caption')}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-4 text-xl font-semibold">{t('software.video.caption')}</figcaption>
            </figure>

            <p className="text-lg leading-relaxed">
              {t('software.additional')}
            </p>
            <p className="text-lg leading-relaxed">
              {t('software.features')}
            </p>
            <ul className="list-disc list-inside text-lg leading-relaxed">
              <li>{t('software.feature1')}</li>
              <li>{t('software.feature2')}</li>
              <li>{t('software.feature3')}</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  )
}

