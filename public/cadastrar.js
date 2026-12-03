const formCadastro = document.getElementById("formCadastro");
const btnCadastrar = document.getElementById("btnCadastrar");

formCadastro.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Verifica se todos os campos obrigatórios foram preenchidos
    if (!formCadastro.checkValidity()) {
        formCadastro.reportValidity();
        return;
    }

    // Captura os dados do formulário
    const dados = new FormData(formCadastro);

    // Desabilita o botão para evitar envios duplicados
    btnCadastrar.disabled = true;
    btnCadastrar.textContent = "Cadastrando...";

    try {
        const response = await fetch("http://localhost:3000/api/vendedor/cadastrar",
            {
                method: "POST",
                body: dados
            }
        );

        const resultado = await response.json();
        console.log("Resultado do cadastro:", resultado);

        // Verifica se ocorreu algum erro no cadastro
        if (!response.ok) {
            throw new Error(
                resultado.mensagem ||
                resultado.error ||
                "Erro ao cadastrar vendedor."
            );
        }

        // Mostra mensagem de sucesso
        alert(resultado.mensagem);

        // Limpa os campos do formulário
        formCadastro.reset();

        // Redireciona para a página de login
        window.location.href = "entrar.html";

    } catch (error) {
        console.error("Erro ao cadastrar vendedor:", error);
        alert(error.message || "Não foi possível realizar o cadastro.");
    } finally {
        // Reativa o botão
        btnCadastrar.disabled = false;
        btnCadastrar.innerHTML = `
            Cadastrar
            <i class="material-icons">arrow_forward</i>
        `;
    }
});