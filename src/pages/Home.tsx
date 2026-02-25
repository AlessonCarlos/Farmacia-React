import ListaCategoria from "../components/categoria/listacategoria/ListaCategorias"

function Home() {
  return (
    <>
      <div className="bg-[#1976D2] flex justify-center">
        <div className="container grid grid-cols-2 text-white max-w-7xl">
          
          <div className="flex flex-col gap-4 items-center justify-center py-8">
            <h2 className="text-5xl font-bold">
              Farm Cia
            </h2>

            <p className="text-xl">
              Sempre o melhor preço para cuidar de você
            </p>

            <div className="flex justify-around gap-4">
              <div className="border-2 border-white rounded-lg px-6 py-2 hover:bg-white hover:text-[#1976D2] transition duration-300 cursor-pointer">
                Produtos
              </div>

              
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://ik.imagekit.io/2zvbvzaqt/Acne%20treatment-amico.png?updatedAt=1744812483586"
              alt="Imagem Página Home"
              className="w-2/3"
            />
          </div>

        </div>
      </div>
        <ListaCategoria />
    </>
  )
}

export default Home