
export default function ContactForm() {
  return (
    <section id="contato">
      <h2 className="text-3xl font-bold mb-4">Contato</h2>
      <form action="/formulario_contato.php" method="POST" className="space-y-4 max-w-xl">
        <input type="text" name="nome" placeholder="Seu nome" required className="w-full p-2 border rounded" />
        <input type="email" name="email" placeholder="Seu email" required className="w-full p-2 border rounded" />
        <textarea name="mensagem" placeholder="Sua mensagem" required className="w-full p-2 border rounded h-32"></textarea>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Enviar</button>
      </form>
    </section>
  )
}
