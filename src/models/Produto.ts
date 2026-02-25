import type Categoria from "./Categoria";

export default interface Produto {
    id: number;
    detalhes: String;
    preco: number;
    foto: string;
    categoria: Categoria | null

}