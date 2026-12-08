const comparadores = document.querySelectorAll(".comparador-imagens");

comparadores.forEach((comparador) => {

    const controle = comparador.querySelector("input");

    controle.addEventListener("input", () => {

        comparador.style.setProperty(
            "--posicao",
            `${controle.value}%`
        );

    });

});