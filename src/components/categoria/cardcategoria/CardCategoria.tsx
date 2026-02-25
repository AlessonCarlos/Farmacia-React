import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps{
    categoria: Categoria
}


function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden border border-slate-200">

            
            <div className="bg-gradient-to-r from-indigo-700 to-blue-600 px-6 py-4">
                <h2 className="text-white text-lg font-semibold tracking-wide">
                    Categoria
                </h2>
            </div>

            
            <div className="flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-indigo-50">
                <p className="text-2xl font-semibold text-slate-800 text-center break-words">
                    {categoria.descricao}
                </p>
            </div>

            
            <div className="flex gap-2 p-4 bg-white border-t border-slate-200">
                <Link
                    to={`/editarcategoria/${categoria.id}`}
                    className="flex-1 py-2.5 rounded-lg text-center text-white bg-indigo-600 hover:bg-indigo-500 transition-colors duration-300 font-medium"
                >
                    Editar
                </Link>

                <Link
                    to={`/deletarcategoria/${categoria.id}`}
                    className="flex-1 py-2.5 rounded-lg text-center text-white bg-rose-500 hover:bg-rose-400 transition-colors duration-300 font-medium"
                >
                    Deletar
                </Link>
            </div>

        </div>
    )
}
export default CardCategoria