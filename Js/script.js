const lista = document.getElementById("ListadeCarros");

if (lista && carros) {
    carros.forEach(carro =>{
        lista.innerHTML += `

    <div class="card">
    <img src="${carro.imagem}" alt="${carro.modelo}">
    <h3>${carro.modelo}</h3>
    <p>Ano: ${carro.ano}</p>
    <p>Preço: ${carro.preco}</p>
    <button onclick="Interesse('${carro.modelo}')">
    Tenho Interesse
    </button>

    </div>
    `;
    });
}

function Interesse(modelo){
    window.open(`https://wa.me/5521970057650?text=Ol%C3%A1!%20Tenho%20interesse%20no%20${modelo}.`, 
        "_blank"
    );
}

const btnVerVeiculos = document.getElementById("VerVeiculos");
if (btnVerVeiculos) {
    btnVerVeiculos.addEventListener("click", () => {
        window.location.href = 'html/veiculos.html';
    });
}