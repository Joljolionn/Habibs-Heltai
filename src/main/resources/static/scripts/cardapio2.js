const customPizzaCard = document.getElementById("custom");
const pizzaModal = document.getElementById("pizzaModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const finalizarPedidoBtn = document.getElementById("finalizarPedidoBtn");
const pizzaCustom = document.getElementById("custom");
const massaSelect = document.getElementById("massa");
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
	constructor(massa, molho, coberturas, preco = 0) {
		this.massa = massa;
		this.molho = molho;
		this.coberturas = coberturas;
		this.preco = preco;
	}

	// retorna descrição textual pra colocar no carrinho
	getDescription() {
		const massa = this.massa?.borda ?? "N/A";
		const molho = this.molho?.sabor ?? "N/A";
		const coberturas =
			this.coberturas?.sabores && this.coberturas.sabores.length
				? this.coberturas.sabores.join(", ")
				: "Nenhuma";
		return (
			`Esfiha com massa ${massa}, molho de ${molho}` +
			(this.coberturas?.sabores?.length
				? ` e coberturas: ${coberturas}`
				: "")
		);
	}

	toPlainObject() {
		return {
			massa: this.massa?.borda,
			molho: this.molho?.sabor,
			coberturas: this.coberturas?.sabores || [],
			preco: this.preco,
		};
	}
}

class PizzaBuilder {
	constructor() {
		this.massa = null;
		this.molho = null;
		this.coberturas = [];
		this.preco = 0;
	}
	addMassa(borda) {
		this.massa = new Massa(borda);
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
			this.molho,
			this.coberturas,
			this.preco,
		);
	}
}

finalizarPedidoBtn.addEventListener("click", function () {
	const massaNome = massaSelect.value;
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
		.addMolho(molhoNome)
		.addCoberturas(coberturasNome)
		.setPreco(preco)
		.build();

	const descricaoHTML = `Esfiha à moda do Kalifa:
                            massa ${pizza.massa.borda},
                            com molho sabor ${pizza.molho.sabor} e
                            coberturas: ${pizza.coberturas.sabores.join(", ") || "nenhuma"}`;

	addToCart(descricaoHTML, pizza.preco);
	pizzaModal.style.display = "none";
});
document
	.getElementById("esfiha-carne")
	.addEventListener("click", () => addToCart("Carne", 35));
document
	.getElementById("esfiha-calabresa")
	.addEventListener("click", () => addToCart("Calabresa", 35));
document
	.getElementById("esfiha-queijo")
	.addEventListener("click", () => addToCart("Queijo", 35));
document
	.getElementById("esfiha-frango")
	.addEventListener("click", () => addToCart("Frango", 35));
document
	.getElementById("esfiha-vegetariana")
	.addEventListener("click", () => addToCart("Vegetariana", 35));

massaSelect.addEventListener("change", atualizarPreco);

molhoSelect.addEventListener("change", atualizarPreco);

coberturasSelect.forEach((c) => {
	c.addEventListener("change", atualizarPreco);
});
