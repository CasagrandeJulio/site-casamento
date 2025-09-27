export default function Presentes() {
  const gifts = [
    {
      img: "/fotos/IMG-20240624-WA0007.jpg",
      name: "Jogo de Toalhas",
      desc: "Conjunto de toalhas macias para o casal.",
      price: "R$ 120,00"
    },
    {
      img: "/fotos/IMG-20240809-WA0021.jpeg",
      name: "Aparelho de Jantar",
      desc: "Serviço completo para 6 pessoas.",
      price: "R$ 350,00"
    },
    {
      img: "/fotos/IMG_20241026_180231490.jpg",
      name: "Liquidificador",
      desc: "Liquidificador potente para sucos e vitaminas.",
      price: "R$ 200,00"
    },
    // Adicione mais presentes conforme desejar
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mt-10">Lista de Presentes</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-xl text-center">
        Aqui você encontra sugestões de presentes para nosso casamento. Obrigado pelo carinho!
      </p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
        {gifts.map((gift, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-lg p-4 flex flex-col items-center">
            <img src={gift.img} alt={gift.name} className="w-full h-48 object-cover rounded-md mb-4" />
            <h2 className="text-xl font-semibold mb-2">{gift.name}</h2>
            <p className="text-gray-600 mb-2 text-center">{gift.desc}</p>
            <span className="text-green-600 font-bold mb-4">{gift.price}</span>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-not-allowed" disabled>
              Pagar (em breve)
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
