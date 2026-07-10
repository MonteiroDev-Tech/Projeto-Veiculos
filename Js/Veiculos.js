const lista = document.getElementById("listaCarros");
const pesquisa = document.getElementById("pesquisa");

function mostrarCarros(listaCarros){

    lista.innerHTML = "";

    listaCarros.forEach(carro => {

        lista.innerHTML += `

        <div class="card">

            <img src="${carro.imagem}" alt="${carro.modelo}">

            <h3>${carro.modelo}</h3>

            <p><strong>Ano:</strong> ${carro.ano}</p>

            <p><strong>Preço:</strong> ${carro.preco}</p>

            <button onclick="interesse('${carro.modelo}')">
                Tenho Interesse
            </button>

        </div>

        `;

    });

}

mostrarCarros(carros);

pesquisa.addEventListener("keyup", () => {

    const texto = pesquisa.value.toLowerCase();

    const filtrados = carros.filter(carro =>
        carro.modelo.toLowerCase().includes(texto)
    );

    mostrarCarros(filtrados);

});

function interesse(modelo){

    window.open(
        `https://wa.me/5521970057650?text=Olá! Tenho interesse no ${modelo}.`,
        "_blank"
    );

}