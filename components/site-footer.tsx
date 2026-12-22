import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="bg-[#184c7c] text-white py-12">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Company Info Column */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Danube Robotics</h2>
            <div className="space-y-2 text-gray-300">
              <p>Belgrade, Republic of Serbia</p>
              <p>CEO: Marko Pavlović</p>
              <p>
                Email:{" "}
                <Link href="mailto:markopavlovicprvi@gmail.com" className="hover:text-white">
                  markopavlovicprvi@gmail.com
                </Link>
              </p>
              <p>Tel: +381-65-4084607</p>
            </div>
          </div>

          {/* Help & Support Column */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Help & Support</h3>
            <div className="space-y-2">
              <p>
                <Link href="/faq" className="text-gray-300 hover:text-white">
                  FAQ
                </Link>
              </p>
              <p>
                <Link href="/feedback" className="text-gray-300 hover:text-white">
                  Use Cases
                </Link>
              </p>
              <p>
                <Link href="/specifications" className="text-gray-300 hover:text-white">
                  Detailed Product Specifications
                </Link>
              </p>
              <p>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  Contact Us
                </Link>
              </p>
              <p>
                <Link href="/blog" className="text-gray-300 hover:text-white">
                  Blog
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-400">&copy; Danube Robotics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

