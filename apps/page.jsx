import ContactFooter from "@/components/contact-footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Main content area - you can add your page content here */}
      <div className="flex items-center justify-center min-h-[60vh] bg-gradient-to-br from-white to-emerald-50">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-sans font-bold text-primary">Welcome to EducaTree</h1>
          <p className="text-lg font-serif text-muted-foreground max-w-2xl">
            Expert educational guidance for JEE, NEET, and comprehensive K-12 preparation
          </p>
        </div>
      </div>

      {/* Contact Footer */}
      <ContactFooter />
    </main>
  )
}
