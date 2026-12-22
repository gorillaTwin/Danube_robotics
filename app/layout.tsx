import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { LanguageProvider } from "@/contexts/LanguageContext"
import "./globals.css"

export const metadata = {
  title: "Danube Robotics",
  description:
    "Affordable intelligent mobile robots for parking lots, hotels and restaurants. Team in Belgrade, Serbia and Tübingen, Germany.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <div className="relative min-h-screen flex flex-col">
            <SiteHeader />
            <main className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}
