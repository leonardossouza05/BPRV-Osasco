
import Header from '../components/Header'
import Gallery from '../components/Gallery'
import ContactForm from '../components/ContactForm'
import MapSection from '../components/MapSection'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-10 space-y-16">
        <section>
          <h2 className="text-3xl font-bold mb-4">Bases Operacionais</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Leste', 'Oeste', 'Norte', 'Sul'].map((base) => (
              <div key={base} className="bg-white shadow-md rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-2">Base {base}</h3>
                <p>Rodovia correspondente à região {base}.</p>
              </div>
            ))}
          </div>
        </section>
        <Gallery />
        <ContactForm />
        <MapSection />
      </main>
      <footer className="bg-gray-800 text-white text-center py-4">
        &copy; 2025 BPRv São Paulo - Todos os direitos reservados.
      </footer>
    </div>
  )
}
