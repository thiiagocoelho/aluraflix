export class Filme {
    private _id: string;
    private _titulo: string;
    private _anoDeLanamento: number;
    private _sinopse: string;
    private _generos: string[];
    private _tipo: string;
    private _urlImagem: string; // Adicionado
    private _avaliacao: number;

    constructor(id: string, titulo: string, anoDeLancamento: number, sinopse: string, generos: string[], tipo: string, urlImagem: string, avaliacao: number) {
        this._id = id;
        this._titulo = titulo;
        this._anoDeLanamento = anoDeLancamento;
        this._sinopse = sinopse;
        this._generos = generos;
        this._tipo = tipo;
        this._urlImagem = urlImagem;
        this._avaliacao = avaliacao;
    }

    get id() {
        return this._id;
    }

    get titulo() {
        return this._titulo;
    }

    get anoDeLanamento() {
        return this._anoDeLanamento;
    }

    get sinopse() {
        return this._sinopse;
    }

    get generos() {
        return this._generos;
    }

    get tipo() {
        return this._tipo;
    }

    get urlImagem() {
        return this._urlImagem;
    }

    get avaliacao() {
        return this._avaliacao;
    }
}

