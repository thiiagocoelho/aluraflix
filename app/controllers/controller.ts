import { Filme } from "../models/filme.js";

export class Controller {
    // Referências aos elementos do formulário
    private form: HTMLFormElement;
    private inputTitulo: HTMLInputElement;
    private inputAnoDeLancamento: HTMLInputElement;
    private inputSinopse: HTMLInputElement;
    private inputTipo: HTMLSelectElement;
    private inputUrlImagem: HTMLInputElement; // Adicionado
    private inputGenero: HTMLInputElement;
    private generosListaUI: HTMLDivElement;
    private botaoSubmit: HTMLButtonElement; // Adicionado
    
    // Referência ao container da lista de mídias
    private midiasContainer: HTMLDivElement;

    // Estado da aplicação
    private generos: string[] = [];
    private midias: Filme[] = [];
    private idMidiaEmEdicao: string | null = null; // Adicionado

    constructor() {
        // Seleciona os elementos do DOM
        this.form = document.querySelector("#form") as HTMLFormElement;
        this.inputTitulo = document.querySelector("#titulo") as HTMLInputElement;
        this.inputAnoDeLancamento = document.querySelector("#ano") as HTMLInputElement;
        this.inputSinopse = document.querySelector("#sinopse") as HTMLInputElement;
        this.inputTipo = document.querySelector("#tipo") as HTMLSelectElement;
        this.inputUrlImagem = document.querySelector("#imagem") as HTMLInputElement; // Adicionado
        this.inputGenero = document.querySelector("#genero") as HTMLInputElement;
        this.generosListaUI = document.querySelector("#generos-lista") as HTMLDivElement;
        this.botaoSubmit = document.querySelector(".botao-adicionar") as HTMLButtonElement; // Adicionado
        this.midiasContainer = document.querySelector(".midias-container") as HTMLDivElement;

        this.configurarListeners();
    }

    private configurarListeners(): void {
        // Listener para adicionar gênero
        this.inputGenero.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                this.adicionarGenero();
            }
        });

        // Listener para remover gênero
        this.generosListaUI.addEventListener('click', (event) => {
            const target = event.target as HTMLElement;
            if (target.classList.contains('fa-xmark')) {
                const generoTexto = target.parentElement?.querySelector('p')?.textContent;
                if (generoTexto) {
                    this.removerGenero(generoTexto);
                }
            }
        });
        
        // Listener para deletar ou editar mídia
        this.midiasContainer.addEventListener('click', (event) => {
             const target = event.target as HTMLElement;
             const midiaElement = target.closest('.midia') as HTMLElement;
             if (!midiaElement) return;

             const midiaId = midiaElement.dataset.id;
             if (!midiaId) return;

             // Verifica se clicou em Deletar
             if (target.closest('.botao-deletar')) {
                 this.removerMidia(midiaId);
             }
             
             // Verifica se clicou em Editar
             if (target.closest('.botao-editar')) {
                 this.carregarMidiaParaEdicao(midiaId);
             }
        });
    }

    // Método principal de submit do formulário
    public salvar(event: Event): void {
        event.preventDefault();

        if (this.idMidiaEmEdicao) {
            // --- MODO DE ATUALIZAÇÃO ---
            this.atualizarMidia();
        } else {
            // --- MODO DE CRIAÇÃO ---
            this.criarNovaMidia();
        }
        
        // Atualiza a tela
        this.renderizarMidias();

        // Limpa o formulário e reseta o estado
        this.limparFormulario();
    }

    private criarNovaMidia(): void {
        const novaMidia = new Filme(
            Date.now().toString(),
            this.inputTitulo.value,
            parseInt(this.inputAnoDeLancamento.value),
            this.inputSinopse.value,
            [...this.generos],
            this.inputTipo.value,
            this.inputUrlImagem.value, // Adicionado
            3 // Avaliação fixa
        );
        this.midias.push(novaMidia);
    }
    
    private atualizarMidia(): void {
        // Encontra a mídia no array
        const midia = this.midias.find(m => m.id === this.idMidiaEmEdicao);
        if (!midia) return;

        // Recria o objeto com os dados atualizados do formulário
        // (Isso é mais seguro do que mutar o objeto, já que as propriedades do modelo são privadas)
        const midiaAtualizada = new Filme(
            midia.id, // Mantém o ID original
            this.inputTitulo.value,
            parseInt(this.inputAnoDeLancamento.value),
            this.inputSinopse.value,
            [...this.generos],
            this.inputTipo.value,
            this.inputUrlImagem.value,
            midia.avaliacao // Mantém a avaliação original
        );

        // Substitui a mídia antiga pela nova no array
        const index = this.midias.findIndex(m => m.id === this.idMidiaEmEdicao);
        this.midias[index] = midiaAtualizada;
    }
    
    private carregarMidiaParaEdicao(id: string): void {
        const midia = this.midias.find(m => m.id === id);
        if (!midia) return;

        // 1. Define o estado de edição
        this.idMidiaEmEdicao = id;

        // 2. Preenche o formulário com os dados da mídia
        this.inputTitulo.value = midia.titulo;
        this.inputAnoDeLancamento.value = midia.anoDeLanamento.toString();
        this.inputSinopse.value = midia.sinopse;
        this.inputTipo.value = midia.tipo;
        this.inputUrlImagem.value = midia.urlImagem;
        this.generos = [...midia.generos]; // Copia os gêneros
        this.renderizarGeneros(); // Atualiza a UI de gêneros

        // 3. Altera o botão de submit
        this.botaoSubmit.textContent = 'Salvar Alterações';
        this.botaoSubmit.style.backgroundColor = '#67c72a'; // Verde
        
        // 4. Rola a tela para o topo para mostrar o formulário
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    private adicionarGenero(): void {
        const novoGenero = this.inputGenero.value.trim();
        if (novoGenero && !this.generos.includes(novoGenero)) {
            this.generos.push(novoGenero);
            this.renderizarGeneros();
        }
        this.inputGenero.value = '';
    }

    private removerGenero(generoParaRemover: string): void {
        this.generos = this.generos.filter(g => g !== generoParaRemover);
        this.renderizarGeneros();
    }
    
    private removerMidia(idParaRemover: string): void {
        this.midias = this.midias.filter(m => m.id !== idParaRemover);
        // Se a mídia removida era a que estava em edição, limpa o formulário
        if (this.idMidiaEmEdicao === idParaRemover) {
            this.limparFormulario();
        }
        this.renderizarMidias();
    }

    private limparFormulario(): void {
        this.form.reset();
        this.generos = [];
        this.renderizarGeneros();
        
        // Reseta o estado de edição
        this.idMidiaEmEdicao = null;
        this.botaoSubmit.textContent = 'Adicionar';
        this.botaoSubmit.style.backgroundColor = 'var(--preto)';
    }

    // --- MÉTODOS DE RENDERIZAÇÃO (VIEW) ---

    private renderizarGeneros(): void {
        this.generosListaUI.innerHTML = '';
        this.generos.forEach(genero => {
            const span = document.createElement('span');
            span.className = 'dados genero';
            span.innerHTML = `
                <p>${genero}</p>
                <i class="fa-solid fa-xmark" style="color: #999999; cursor: pointer;"></i>
            `;
            this.generosListaUI.appendChild(span);
        });
    }
    
    private renderizarMidias(): void {
        this.midiasContainer.innerHTML = '';
        
        this.midias.forEach(midia => {
            const midiaElement = document.createElement('section');
            midiaElement.className = 'midia';
            midiaElement.dataset.id = midia.id;
            
            const generosHtml = midia.generos.map(g => `<span class="dados"><p>${g}</p></span>`).join('');
            
            // Lógica para exibir imagem ou ícone
            const posterHtml = midia.urlImagem
                ? `<img src="${midia.urlImagem}" alt="Poster de ${midia.titulo}" class="midia-poster-img" onerror="this.parentElement.innerHTML = '<i class=\\'fa-solid fa-photo-film\\'></i>';">` // Fallback com 'onerror'
                : '<i class="fa-solid fa-photo-film"></i>';

            midiaElement.innerHTML = `
                <div class="midia-poster">
                    ${posterHtml}
                </div>
                <div class="midia-dados">
                    <div class="dados-box">
                        <div class="detalhes">
                            <span class="dados"><p>${midia.tipo === 'filme' ? 'Filme' : 'Série'}</p></span>
                            <span class="dados"><p>${midia.anoDeLanamento}</p></span>
                            ${generosHtml}
                            <div class="avaliação">
                                ${this.gerarEstrelas(midia.avaliacao)}
                            </div>
                        </div>
                        <div class="principais">
                            <h2 class="titulo">${midia.titulo}</h2>
                            <p class="sinopse">${midia.sinopse}</p>
                        </div>
                    </div>
                    <div class="icons-box">
                        <!-- Adicionada classe 'botao-editar' -->
                        <span class="botao botao-editar">
                            <i class="fa-regular fa-pen-to-square"></i>
                        </span>
                        <span class="botao botao-deletar">
                            <img src="./style/assets/icons/deletar.svg" alt="Deletar">
                        </span>
                    </div>
                </div>
            `;
            
            this.midiasContainer.appendChild(midiaElement);
        });
    }
    
    private gerarEstrelas(avaliacao: number): string {
        let estrelasHtml = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= avaliacao) {
                estrelasHtml += '<i class="fa-solid fa-star"></i>';
            } else {
                estrelasHtml += '<i class="fa-regular fa-star"></i>';
            }
        }
        return estrelasHtml;
    }
}

