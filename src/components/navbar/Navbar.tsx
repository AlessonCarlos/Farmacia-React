import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className="w-full flex justify-center py-4 bg-amber-900 text-white">

                <div className="container flex justify-between text-lg mx-8">
                    <Link to='/home' className="text-2xl font-bold">Farm Cia</Link> 
                    <div className="flex gap-6">
                        Produtos
                        Categorias
                    </div>
                </div>
            </div>
        </>
    )
}
export default Navbar