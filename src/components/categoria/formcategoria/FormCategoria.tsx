import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import type Categoria from "../../../models/Categoria"
import { useNavigate, useParams } from "react-router-dom"
import { ClipLoader } from "react-spinners";
import { atualizar, buscar, cadastrar } from "../../../services/Service"

function FormCategoria() {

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


    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        });
    }

    function retornar() {
        navigate("/categoria");
    }


    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        try {
            if (id !== undefined) {
                await atualizar(`/categorias`, categoria, setCategoria);
                alert("Categoria atualizada com sucesso!");
            } else {
                await cadastrar(`/categorias`, categoria, setCategoria);
                alert("Categoria cadastrada com sucesso!");
            }

            retornar();

        } catch (error) {
            console.error("Erro ao salvar categoria:", error);
            alert("Erro ao salvar categoria.");
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">

            <div className="bg-white w-full max-w-xl rounded-2xl shadow-lg p-8">

                <h1 className="text-3xl font-bold text-center text-indigo-900 mb-6">
                    {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
                </h1>

                <form className="flex flex-col gap-6" onSubmit={gerarNovaCategoria}>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="descricao"
                            className="text-slate-700 font-medium"
                        >
                            Descrição da categoria
                        </label>

                        <input
                            type="text"
                            placeholder="Descreva aqui a categoria"
                            name="descricao"
                            className="border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 transition duration-200"
                            value={categoria.descricao}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-indigo-800 text-white font-semibold py-3 rounded-lg hover:bg-indigo-600 transition duration-300 shadow-md"
                    >
                        {isLoading ?
                            <ClipLoader
                                color="#ffffff"
                                size={24}
                            /> :
                            <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
                        }
                    </button>

                </form>
            </div>
        </div>
    )
}

export default FormCategoria