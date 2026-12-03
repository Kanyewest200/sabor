const formEntrar = document.getElementById("formEntrar");

formEntrar.addEventListener("submit", async (event) => {
    event.preventDefault();

    const dados = new FormData(formEntrar);
    console.log(dados);

    const objeto = Object.fromEntries(dados);//!
    console.log(objeto);

    try {
        const response = await fetch("http://localhost:3000/api/vendedor/entrar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },//!
            body: JSON.stringify(objeto)//!
        });

        const resultado = await response.json();
        console.log(resultado);

        if (!response.ok) {
            throw new Error(resultado.mensagem);
        }

        console.log(resultado);

        //MOstra um alerta com uma mensagem
        alert(resultado.mensagem);

        //Zera todos os campos do formúlario HTML
        formEntrar.reset();

      window.location.href= 'painel.html';  
    } catch (error) {
        console.log(error);
    }
});