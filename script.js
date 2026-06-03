// Produtos ficam em ordem de chegada; links novos atualizam o item existente no lugar.
const products = [
  {
    name: "Álbum Figurinhas Oficial Copa Do Mundo 2026 + 35 Figurinhas",
    category: "Colecionáveis",
    description:
      "Álbum oficial da Copa do Mundo 2026 com 35 figurinhas para começar a coleção.",
    benefits: [
      "Acompanha 35 figurinhas",
      "Produto para fãs e colecionadores",
      "Presente certeiro para entrar no clima da Copa",
    ],
    price: "R$ 67,80",
    originalPrice: "R$ 99,86",
    discount: "32% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/album-copa-2026-35-figurinhas.webp",
    link: "https://meli.la/14QtQEQ",
  },
  {
    name: "Camiseta Copa 2026 Esportiva Dryfit 100 Poliéster Brasileiro Azul M",
    category: "Moda Esportiva",
    description:
      "Camiseta esportiva estilo Brasil em tecido dryfit, leve para torcida, treino e uso casual.",
    benefits: [
      "Tecido leve de poliéster",
      "Modelo azul para torcida do Brasil",
      "Boa opção para jogos e dia a dia",
    ],
    price: "R$ 75,99",
    originalPrice: "",
    discount: "",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/camiseta-copa-2026-dryfit-azul.webp",
    link: "https://meli.la/1KngZFa",
  },
  {
    name: "Parafusadeira E Furadeira De Impacto WF 12K3.2 WAP Amarelo 127/220v 60hz",
    category: "Ferramentas",
    description:
      "Parafusadeira e furadeira de impacto WAP sem fio, prática para reparos, montagens e pequenos projetos.",
    benefits: [
      "Função para furar e parafusar",
      "Bateria para uso sem fio",
      "Boa para reparos domésticos",
    ],
    price: "R$ 119,97",
    originalPrice: "R$ 179,90",
    discount: "33% OFF no Pix ou Saldo no Mercado Pago",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/parafusadeira-wap-wf-12k3-2.webp",
    link: "https://meli.la/1LWW88c",
  },
  {
    name: "Perfume Desodorante Colônia Feminina Hello Kitty Apaixonada 25ml Jequiti",
    category: "Perfumes",
    description:
      "Colônia Hello Kitty Apaixonada com fragrância frutal confortável, delicada e perfeita para uso diário.",
    benefits: [
      "Frasco temático Hello Kitty de 25 ml",
      "Fragrância frutal confortável",
      "Boa opção para presente",
    ],
    price: "R$ 23,31",
    originalPrice: "R$ 25,90",
    discount: "10% OFF no Pix",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/hello-kitty-apaixonada-jequiti.png",
    link: "https://meli.la/1eNqUKf",
  },
  {
    name: "Perfume Cebolinha Deo Colônia Jequiti 50ml - Embalagem Vidro Turma Da Mônica",
    category: "Perfumes",
    description:
      "Deo colônia Cebolinha Turma da Mônica com embalagem de vidro, notas cítricas e fundo amadeirado.",
    benefits: [
      "Frasco de vidro de 50 ml",
      "Notas de bergamota, limão, sândalo e âmbar",
      "Produto vegano e livre de crueldade",
    ],
    price: "R$ 44,90",
    originalPrice: "",
    discount: "",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/cebolinha-jequiti-50ml.png",
    link: "https://meli.la/1ucYSWF",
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
