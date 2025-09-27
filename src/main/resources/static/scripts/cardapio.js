const customPizzaCard = document.getElementById("custom");
const pizzaModal = document.getElementById("pizzaModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const finalizarPedidoBtn = document.getElementById("finalizarPedidoBtn");
const pizzaCustom = document.getElementById("custom");
const massaSelect = document.getElementById("massa");
const tamanhoSelect = document.getElementById("tamanho");
const molhoSelect = document.getElementById("molho");
const coberturasSelect = document.querySelectorAll(
	".modal-coberturas input[type='checkbox']",
);
const precoElemento = document.querySelector(".modal-preco p");

// Função para atualizar o preço total conforme itens adicionados no Modal
function atualizarPreco() {
	let preco = 0;

	// Massa
	if (massaSelect && massaSelect.selectedOptions[0]) {
		preco += Number(massaSelect.selectedOptions[0].dataset.preco || 0);
	}

	// Tamanho
	if (tamanhoSelect && tamanhoSelect.selectedOptions[0]) {
		preco += Number(tamanhoSelect.selectedOptions[0].dataset.preco || 0);
	}

	// Molho
	if (molhoSelect && molhoSelect.selectedOptions[0]) {
		preco += Number(molhoSelect.selectedOptions[0].dataset.preco || 0);
	}

	coberturasSelect.forEach((c) => {
		if (c.checked) preco += Number(c.dataset.preco || 0);
	});

	// Atualiza o preço no modal
	if (precoElemento) {
		precoElemento.textContent = `Preço: R$ ${preco}`;
	}
}

// Exibir o modal ao escolher "Customizada"
pizzaCustom.addEventListener("click", function (e) {
	e.currentTarget.blur();
	pizzaModal.style.display = "flex"; // Exibe o modal
});

// Fechar o modal
closeModalBtn.addEventListener("click", function () {
	pizzaModal.style.display = "none";
});

function calcularPrecoPizza() {
	let preco = 0;

	// Massa
	preco += Number(massaSelect.selectedOptions[0].dataset.preco || 0);

	// Tamanho
	preco += Number(tamanhoSelect.selectedOptions[0].dataset.preco || 0);

	// Molho
	preco += Number(molhoSelect.selectedOptions[0].dataset.preco || 0);

	// Coberturas
	coberturasSelect.forEach((c) => {
		if (c.checked) preco += Number(c.dataset.preco || 0);
	});

	return preco;
}

// CÓDIGO PARA FINALIZAR UM PEDIDO DO CARRINHO

// --- Classes do Builder + Pizza ---
class Massa {
	constructor(borda) {
		this.borda = borda;
	}
}
class Tamanho {
	constructor(medida) {
		this.medida = medida;
	}
}
class Molho {
	constructor(sabor) {
		this.sabor = sabor;
	}
}
class Coberturas {
	constructor(sabores) {
		this.sabores = sabores;
	}
}

class Pizza {
	constructor(massa, tamanho, molho, coberturas, preco = 0) {
		this.massa = massa;
		this.tamanho = tamanho;
		this.molho = molho;
		this.coberturas = coberturas;
		this.preco = preco;
	}

	// retorna descrição textual pra colocar no carrinho
	getDescription() {
		const massa = this.massa?.borda ?? "N/A";
		const tamanho = this.tamanho?.medida ?? "N/A";
		const molho = this.molho?.sabor ?? "N/A";
		const coberturas =
			this.coberturas?.sabores && this.coberturas.sabores.length
				? this.coberturas.sabores.join(", ")
				: "Nenhuma";
		return (
			`Pizza ${tamanho} com massa ${massa}, molho de ${molho}` +
			(this.coberturas?.sabores?.length
				? ` e coberturas: ${coberturas}`
				: "")
		);
	}

	toPlainObject() {
		return {
			massa: this.massa?.borda,
			tamanho: this.tamanho?.medida,
			molho: this.molho?.sabor,
			coberturas: this.coberturas?.sabores || [],
			preco: this.preco,
		};
	}
}

class PizzaBuilder {
	constructor() {
		this.massa = null;
		this.tamanho = null;
		this.molho = null;
		this.coberturas = [];
		this.preco = 0;
	}
	addMassa(borda) {
		this.massa = new Massa(borda);
		return this;
	}
	addTamanho(medida) {
		this.tamanho = new Tamanho(medida);
		return this;
	}
	addMolho(sabor) {
		this.molho = new Molho(sabor);
		return this;
	}
	addCoberturas(sabores) {
		this.coberturas = new Coberturas(sabores);
		return this;
	}
	setPreco(valor) {
		this.preco = Number(valor) || 0;
		return this;
	}
	build() {
		return new Pizza(
			this.massa,
			this.tamanho,
			this.molho,
			this.coberturas,
			this.preco,
		);
	}
}

finalizarPedidoBtn.addEventListener("click", function () {
	const massaNome = massaSelect.value;
	const tamanhoNome = tamanhoSelect.value;
	const molhoNome = molhoSelect.value;
	const coberturasNome = [];

	coberturasSelect.forEach((c) => {
		if (c.checked)
			coberturasNome.push(
				c.value.charAt(0).toUpperCase() + c.value.slice(1),
			);
	});

	const preco = calcularPrecoPizza();

	const builder = new PizzaBuilder();
	const pizza = builder
		.addMassa(massaNome)
		.addTamanho(tamanhoNome)
		.addMolho(molhoNome)
		.addCoberturas(coberturasNome)
		.setPreco(preco)
		.build();

	const descricaoHTML = `Pizza à moda da Casa:
                            massa ${pizza.massa.borda}, ${pizza.tamanho.medida}
                            com molho sabor ${pizza.molho.sabor} e
                            coberturas: ${pizza.coberturas.sabores.join(", ") || "nenhuma"}`;

	addToCart(descricaoHTML, pizza.preco);
	pizzaModal.style.display = "none";
});
document
	.getElementById("pizza-margherita")
	.addEventListener("click", () => addToCart("Pizza Margherita", 35));
document
	.getElementById("pizza-calabresa")
	.addEventListener("click", () => addToCart("Pizza Calabresa", 35));
document
	.getElementById("pizza-portuguesa")
	.addEventListener("click", () => addToCart("Pizza Portuguesa", 35));
document
	.getElementById("pizza-frango")
	.addEventListener("click", () => addToCart("Pizza Frango", 35));
document
	.getElementById("pizza-vegetariana")
	.addEventListener("click", () => addToCart("Pizza Vegetariana", 35));

massaSelect.addEventListener("change", atualizarPreco);

tamanhoSelect.addEventListener("change", atualizarPreco);

molhoSelect.addEventListener("change", atualizarPreco);

coberturasSelect.forEach((c) => {
	c.addEventListener("change", atualizarPreco);
});
