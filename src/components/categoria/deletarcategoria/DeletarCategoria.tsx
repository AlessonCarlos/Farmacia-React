import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { buscar, cadastrar, deletar } from "../../../services/Service";

function DeletarCategoria() {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    const { id } = useParams<{ id: string }>();

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    async function buscarPorId(id: string) {
        try {
            setIsLoading(true);
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error) {
            console.error("Erro ao buscar categoria:", error);
        } finally {
            setIsLoading(false);
        }
    }

    function retornar() {
        navigate("/categoria");
    }

    async function deletarCategoria() {
        setIsLoading(true);
        try {
            if (id !== undefined) {
                await deletar(`/categorias/${id}`);
                alert("Categoria deletada com sucesso!");
            }

            retornar();

        } catch (error) {
            console.error("Erro ao deletar categoria:", error);
            alert("Erro ao deletar categoria.");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-center text-indigo-900 mb-6">
                    Deletar Categoria
                </h1>

                <p className="text-center text-slate-700 font-medium mb-6">
                    Você tem certeza de que deseja apagar a categoria a seguir?
                </p>

                <div className="border border-slate-300 rounded-xl overflow-hidden">

                    <header className="py-3 px-6 bg-indigo-800 text-white font-semibold text-xl">
                        Categoria
                    </header>

                    <p className='p-8 text-3xl bg-slate-200 h-full'>{categoria.descricao}</p>
                    <div className="flex">
                        <button
                            className="w-full py-3 bg-red-500 text-white font-semibold hover:bg-red-600 transition duration-300"
                            onClick={retornar}>
                            Não
                        </button>

                        <button
                            className="w-full py-3 bg-indigo-800 text-white font-semibold hover:bg-indigo-600 transition duration-300"
                            onClick={deletarCategoria}>
                            {isLoading ?
                                <ClipLoader
                                    color="#ffffff"
                                    size={24}
                                /> :
                                <span>Sim</span>
                            }
                        </button>
                    </div>

                </div>

            </div>
        </div>
    )
}

export default DeletarCategoria