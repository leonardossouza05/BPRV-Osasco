
export default function Gallery() {
  return (
    <section id="galeria">
      <h2 className="text-3xl font-bold mb-4">Galeria Institucional</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((num) => (
          <img key={num} src={`/images/imagem${num}.jpg`} alt={`Imagem ${num}`} className="rounded-lg shadow-md" />
        ))}
      </div>
    </section>
  )
}
