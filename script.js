const products = [
  {
    name: "Álbum Copa do Mundo FIFA 2026 Panini Oficial + 21 Figurinhas",
    category: "Colecionáveis",
    description:
      "Álbum oficial Panini da Copa do Mundo FIFA 2026 com figurinhas para começar a coleção no clima do mundial.",
    benefits: [
      "Produto oficial para colecionadores",
      "Já acompanha 21 figurinhas",
      "Presente certeiro para fãs de futebol",
    ],
    price: "R$ 75,65",
    originalPrice: "R$ 119,99",
    discount: "36% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/album-copa-2026-panini.jpg",
    link: "https://meli.la/1wHhoJV",
  },
  {
    name: "Camiseta Copa 2026 Esportiva Dryfit 100% Poliéster Brasileiro",
    category: "Moda Esportiva",
    description:
      "Camiseta esportiva estilo Brasil, feita em tecido dryfit 100% poliéster para jogos, torcida, treino e uso casual.",
    benefits: [
      "Tecido leve e confortável",
      "Visual Brasil para torcida e rolê",
      "Boa opção para treino e dia a dia",
    ],
    price: "R$ 65,90",
    originalPrice: "",
    discount: "",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/camiseta-brasil-copa-2026.svg",
    link: "https://meli.la/1GgftTN",
  },
  {
    name: "Parafusadeira e Furadeira de Impacto WF 12K3.2 WAP",
    category: "Ferramentas",
    description:
      "Parafusadeira e furadeira WAP 12V sem fio, prática para reparos, montagens e pequenos projetos em casa.",
    benefits: [
      "Sem fio e fácil de transportar",
      "Função para furar e parafusar",
      "Boa para reparos domésticos",
    ],
    price: "R$ 119,97",
    originalPrice: "R$ 179,90",
    discount: "33% OFF no Pix ou Saldo no Mercado Pago",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/parafusadeira-wap-wf-12k3-2.png",
    link: "https://meli.la/1LWW88c",
  },
];

const productsGrid = document.querySelector("#productsGrid");

function createProductCard(product) {
  const benefits = product.benefits.map((benefit) => `<li>${benefit}</li>`).join("");
  const originalPrice = product.originalPrice
    ? `<span class="product-original-price">${product.originalPrice}</span>`
    : "";
  const discount = product.discount ? `<span class="discount-pill">${product.discount}</span>` : "";

  return `
    <article class="product-card">
      <div class="product-media">
        <img class="product-stamp" src="${product.badge}" alt="Selo Tá Valendo Club" loading="lazy" />
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-content">
        <span class="product-category">${product.category}</span>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <ul class="benefits">${benefits}</ul>
        <div class="product-offer">
          ${discount}
          <div class="product-price-row">
            <span class="product-price">${product.price || ""}</span>
            ${originalPrice}
          </div>
        </div>
        <a class="product-button" href="${product.link}" target="_blank" rel="noopener sponsored">
          Ver no Mercado Livre
        </a>
      </div>
    </article>
  `;
}

function renderProducts() {
  productsGrid.innerHTML = products.map(createProductCard).join("");
}

renderProducts();
