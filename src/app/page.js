import Image from "next/image";
import CarouselGallery from "./CarouselGallery";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
  <h1 className="text-7xl font-bold mt-10" style={{ fontFamily: 'Dancing Script, cursive' }}>Chiara & Julio</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-xl text-center">
        Bem-vindos ao nosso site de casamento! Aqui você vai encontrar informações sobre nossa história, fotos e a lista de presentes.
      </p>

      <div className="mt-10 w-full max-w-2xl">
        <CarouselGallery />
      </div>
    </div>
  )
}
