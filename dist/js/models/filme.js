export class Filme {
    _id;
    _titulo;
    _anoDeLanamento;
    _sinopse;
    _generos;
    _tipo;
    _urlImagem; // Adicionado
    _avaliacao;
    constructor(id, titulo, anoDeLancamento, sinopse, generos, tipo, urlImagem, avaliacao) {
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
