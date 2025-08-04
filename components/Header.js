
export default function Header() {
  return (
    <header className="bg-blue-900 text-white py-6">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">BPRv São Paulo</h1>
        <nav className="space-x-4">
          <a href="#bases" className="hover:underline">Bases</a>
          <a href="#galeria" className="hover:underline">Galeria</a>
          <a href="#contato" className="hover:underline">Contato</a>
        </nav>
      </div>
    </header>
  )
}
