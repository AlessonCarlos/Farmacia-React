
import { SyncLoader } from "react-spinners";
import CardCategoria from "../cardcategoria/CardCategoria";
import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";


function ListaCategoria() {

    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [categoria, setCategoria] = useState<Categoria[]>([]);

    useEffect(() => {
        buscarCategoria();
    }, []);

    async function buscarCategoria() {
        try {
            setIsLoading(true);

            await buscar('/categorias', setCategoria);

        } catch (error) {
            console.error("Erro ao buscar categorias:", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            {isLoading && (
                <SyncLoader
                    color="#312e81"
                    size={32}
                />
            )}
            <div className="flex justify-center w-full my-4">
                <div className="container flex flex-col">
                    {(!isLoading && categoria.length === 0) && (
                        <span className="text-3xl text-center my-8">
                            Nenhum Tema foi encontrado!
                        </span>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {
                            categoria.map((categoria) => (
                                <CardCategoria key={categoria.id} categoria={categoria} />
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    )
}
export default ListaCategoria;