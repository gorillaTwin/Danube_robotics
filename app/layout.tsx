import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { LanguageProvider } from "@/contexts/LanguageContext"
import "./globals.css"

export const metadata = {
  title: "Danube Robotics",
  description:
    "We make affordable mobile robots for hotels, restaurants and parking lots. Our robots carry out inspections, deliver items, and bring EV charging to places where no chargers are installed.",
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
