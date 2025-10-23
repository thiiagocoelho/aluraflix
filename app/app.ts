import { Controller } from "./controllers/controller.js";

const controller = new Controller();
const form = document.querySelector("#form");

if(form) {
    form.addEventListener('submit', (event) => {
        controller.salvar(event);
    })
} else {
    console.error("Erro: Formulário #form não encontrado.");
}

