// Produtos ficam cadastrados em ordem de chegada; a vitrine mostra do mais recente ao mais antigo.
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
  {
    name: "Bandeira Do Brasil Grande Torcida Brasileira Copa Torcedor",
    category: "Copa e Torcida",
    description:
      "Bandeira grande do Brasil para torcida, decoração e momentos de jogo.",
    benefits: [
      "Visual Brasil para torcer",
      "Boa para jogos e eventos",
      "Item prático para decoração de Copa",
    ],
    price: "R$ 25,12",
    originalPrice: "",
    discount: "",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/bandeira-brasil-torcida-copa.webp",
    link: "https://meli.la/2BU4hee",
  },
  {
    name: "Ez Vip Black - Eau De Parfum 100ml Exclusivo",
    category: "Perfumes",
    description:
      "Eau de Parfum EZ Vip Black de 100 ml com proposta marcante para uso diário ou presente.",
    benefits: [
      "Frasco de 100 ml",
      "Eau de Parfum exclusivo",
      "Boa opção para presente",
    ],
    price: "R$ 39,00",
    originalPrice: "R$ 68,90",
    discount: "43% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/ez-vip-black-edp-100ml.webp",
    link: "https://meli.la/2GzXLRE",
  },
  {
    name: "Ez Scand - Eau De Parfum 100ml Exclusivo",
    category: "Perfumes",
    description:
      "Eau de Parfum EZ Scand de 100 ml em frasco exclusivo para completar a rotina.",
    benefits: [
      "Frasco de 100 ml",
      "Perfume Eau de Parfum",
      "Boa escolha para uso diário",
    ],
    price: "R$ 42,00",
    originalPrice: "R$ 68,90",
    discount: "39% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/ez-scand-edp-100ml.webp",
    link: "https://meli.la/1E8NajD",
  },
  {
    name: "Ez Vip Men - Eau De Parfum 100ml Exclusivo",
    category: "Perfumes",
    description:
      "Eau de Parfum EZ Vip Men de 100 ml com perfil masculino e frasco exclusivo.",
    benefits: [
      "Frasco de 100 ml",
      "Perfil masculino",
      "Boa opção para presente",
    ],
    price: "R$ 39,00",
    originalPrice: "R$ 68,90",
    discount: "43% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/ez-vip-men-edp-100ml.webp",
    link: "https://meli.la/347xJMx",
  },
  {
    name: "Ez Vip Sexy Woman - Eau De Parfum 100ml",
    category: "Perfumes",
    description:
      "Eau de Parfum EZ Vip Sexy Woman de 100 ml com frasco feminino em tom rosa.",
    benefits: [
      "Frasco de 100 ml",
      "Perfume feminino",
      "Boa opção para uso diário",
    ],
    price: "R$ 43,55",
    originalPrice: "R$ 68,90",
    discount: "36% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/ez-vip-sexy-woman-edp-100ml.webp",
    link: "https://meli.la/23JQrsU",
  },
  {
    name: "Jaqueta Bobojaco Feminina Puffer Impermeável Inverno Térmica Preto 40 A 42 Lisa",
    category: "Moda Inverno",
    description:
      "Jaqueta feminina puffer impermeável e térmica para dias frios de inverno.",
    benefits: [
      "Modelo puffer feminino",
      "Proteção para frio e inverno",
      "Acabamento impermeável",
    ],
    price: "R$ 174,97",
    originalPrice: "",
    discount: "",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/jaqueta-bobojaco-feminina-puffer.webp",
    link: "https://meli.la/2ezKAAs",
  },
  {
    name: "Jaqueta Bobojaco Casaco Forrado Impermeável Frio Neve Moto Preto G Lisa",
    category: "Moda Inverno",
    description:
      "Jaqueta bobojaco forrada e impermeável para frio, neve, moto e rotina de inverno.",
    benefits: [
      "Casaco forrado",
      "Acabamento impermeável",
      "Boa para frio intenso",
    ],
    price: "R$ 160,02",
    originalPrice: "R$ 219,97",
    discount: "27% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/jaqueta-bobojaco-casaco-forrado.webp",
    link: "https://meli.la/1RabZ4k",
  },
  {
    name: "Kit Body Splash Masculino Adventus E Enigma 200ml",
    category: "Perfumaria",
    description:
      "Kit masculino com body splash Adventus e Enigma em frascos de 200 ml.",
    benefits: [
      "Kit com duas fragrâncias",
      "Frascos de 200 ml",
      "Boa opção para rotina diária",
    ],
    price: "R$ 84,39",
    originalPrice: "R$ 140,00",
    discount: "39% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/kit-body-splash-masculino-adventus-enigma.webp",
    link: "https://meli.la/2FyriG4",
  },
  {
    name: "Kit C/ 2 Body Splash Feminino Barbours Beauty 200ml Cada",
    category: "Perfumaria",
    description:
      "Kit feminino com 2 body splash Barbours Beauty de 200 ml cada.",
    benefits: [
      "Kit com 2 unidades",
      "Frascos de 200 ml cada",
      "Fragrâncias para uso diário",
    ],
    price: "R$ 85,00",
    originalPrice: "R$ 139,90",
    discount: "39% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/kit-body-splash-feminino-barbours.webp",
    link: "https://meli.la/1Y9x1Vo",
  },
  {
    name: "Meoky Copo Térmico Inox 1200ml Com Tampa E Canudo",
    category: "Casa e Utilidades",
    description:
      "Copo térmico Meoky em inox com 1200 ml, tampa e canudo para levar no dia a dia.",
    benefits: [
      "Capacidade de 1200 ml",
      "Acompanha tampa e canudo",
      "Construção em inox",
    ],
    price: "R$ 97,00",
    originalPrice: "R$ 388,00",
    discount: "75% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/meoky-copo-termico-1200ml.webp",
    link: "https://meli.la/18WKvyA",
  },
  {
    name: "Relógio Smartwatch N10 Esporte Masculino Feminino 4pulseiras",
    category: "Tecnologia",
    description:
      "Smartwatch N10 esportivo para uso masculino e feminino, com 4 pulseiras.",
    benefits: [
      "Acompanha 4 pulseiras",
      "Modelo esportivo",
      "Boa opção para rotina e treinos",
    ],
    price: "R$ 66,51",
    originalPrice: "R$ 145,90",
    discount: "54% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/smartwatch-n10-4-pulseiras.webp",
    link: "https://meli.la/1XyECbu",
  },
  {
    name: "Taiff Escova Secadora Gloss Bivolt Rose Rosa",
    category: "Beleza",
    description:
      "Escova secadora Taiff Gloss bivolt em acabamento rose para secar e modelar os cabelos.",
    benefits: [
      "Modelo bivolt",
      "Seca e modela",
      "Acabamento rose",
    ],
    price: "R$ 162,58",
    originalPrice: "R$ 422,43",
    discount: "61% OFF no Pix",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/taiff-escova-secadora-gloss-rose.webp",
    link: "https://meli.la/2cdHrpj",
  },
  {
    name: "Conjunto Colar Brinco Zirconia Folheado A Ouro Presente",
    category: "Acessórios",
    description:
      "Conjunto com colar e brincos de zircônia folheado a ouro, ideal para presente.",
    benefits: [
      "Conjunto com colar e brincos",
      "Detalhes em zircônia",
      "Boa opção para presente",
    ],
    price: "R$ 34,20",
    originalPrice: "R$ 89,99",
    discount: "62% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/conjunto-colar-brinco-zirconia-ouro.webp",
    link: "https://meli.la/21BMccY",
  },
  {
    name: "Fritadeira Air Fryer Forno Oven 12l, Mondial, 2000w - Afon-12l-bi",
    category: "Eletroportáteis",
    description:
      "Air fryer forno oven Mondial de 12 litros e 2000 W para preparar receitas com praticidade.",
    benefits: [
      "Capacidade de 12 litros",
      "Potência de 2000 W",
      "Formato forno oven",
    ],
    price: "R$ 599,90",
    originalPrice: "R$ 699,00",
    discount: "14% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/mondial-air-fryer-forno-oven-12l.webp",
    link: "https://meli.la/2NwY8fi",
  },
  {
    name: "Conjunto Lingerie Cinta Liga Sensual Completo Fantasia.",
    category: "Moda Íntima",
    description:
      "Conjunto de lingerie com cinta liga em composição completa para ocasiões especiais.",
    benefits: [
      "Conjunto completo",
      "Acompanha cinta liga",
      "Modelo com renda",
    ],
    price: "R$ 96,90",
    originalPrice: "R$ 139,40",
    discount: "30% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/conjunto-lingerie-cinta-liga.webp",
    link: "https://meli.la/2yKnNw7",
  },
  {
    name: "Massageador Muscular Profissional Elétrico Portátil Pistola Aparelho Fisioterapia 127/220v Preto",
    category: "Saúde e Bem-estar",
    description:
      "Massageador muscular elétrico portátil em formato pistola para relaxamento e fisioterapia.",
    benefits: [
      "Modelo portátil",
      "Uso muscular e fisioterapia",
      "Acompanha ponteiras de massagem",
    ],
    price: "R$ 31,00",
    originalPrice: "",
    discount: "",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/massageador-muscular-pistola.webp",
    link: "https://meli.la/1iEhxD6",
  },
  {
    name: "Jogo Panela Antiaderente Brinox Ceramic Life Smart Easy 7 Un Cor Vermelho",
    category: "Casa e Cozinha",
    description:
      "Jogo de panelas Brinox Ceramic Life Smart Easy com 7 peças antiaderentes na cor vermelha.",
    benefits: [
      "Conjunto com 7 peças",
      "Revestimento antiaderente",
      "Cor vermelha",
    ],
    price: "R$ 372,42",
    originalPrice: "R$ 457,23",
    discount: "18% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/jogo-panelas-brinox-ceramic-life-vermelho.webp",
    link: "https://meli.la/1Hs478q",
  },
  {
    name: "Fone De Ouvido TWS Philips TAT1109BK/00 Preto IPX4",
    category: "Tecnologia",
    description:
      "Fone de ouvido TWS Philips TAT1109BK/00 preto com proteção IPX4.",
    benefits: [
      "Modelo TWS sem fio",
      "Proteção IPX4",
      "Acompanha estojo de carregamento",
    ],
    price: "R$ 128,04",
    originalPrice: "R$ 199,00",
    discount: "35% OFF no Pix ou Saldo no Mercado Pago",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/fone-philips-tws-tat1109bk.webp",
    link: "https://meli.la/2Qvk8PT",
  },
  {
    name: "Barraca Camping Impermeável 6-8 Pessoas UPF50+ Oxford Preto",
    category: "Camping",
    description:
      "Barraca de camping impermeável para 6 a 8 pessoas, com proteção UPF50+ e tecido Oxford.",
    benefits: [
      "Capacidade para 6 a 8 pessoas",
      "Tecido Oxford impermeável",
      "Proteção UPF50+",
    ],
    price: "R$ 481,42",
    originalPrice: "R$ 999,00",
    discount: "51% OFF no Pix",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/barraca-camping-6-8-pessoas.webp",
    link: "https://meli.la/26zQnNE",
  },
  {
    name: "Kit 2 Baby Doll Curto Feminino Fresquinho Verão Promoção",
    category: "Moda Íntima",
    description:
      "Kit com 2 baby dolls curtos femininos, leves e fresquinhos para o verão.",
    benefits: [
      "Kit com 2 unidades",
      "Modelo curto",
      "Tecido leve para o verão",
    ],
    price: "R$ 48,02",
    originalPrice: "R$ 58,99",
    discount: "18% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/kit-2-baby-doll-curto-feminino.webp",
    link: "https://meli.la/2pb8Yum",
  },
  {
    name: "Kit 2 Blusas Moletom Masculino Bolso Canguru Cordão Capuz",
    category: "Moda Masculina",
    description:
      "Kit com 2 blusas de moletom masculinas com bolso canguru, cordão e capuz.",
    benefits: [
      "Kit com 2 blusas",
      "Bolso canguru",
      "Capuz com cordão",
    ],
    price: "R$ 135,00",
    originalPrice: "R$ 149,00",
    discount: "9% OFF",
    badge: "assets/selo-ta-valendo-club.png",
    image: "assets/products/kit-2-blusas-moletom-masculino.webp",
    link: "https://meli.la/2sVdoLt",
  },
];

const productsGrid = document.querySelector("#productsGrid");
const productSearch = document.querySelector("#productSearch");
const categoryFilter = document.querySelector("#categoryFilter");
const clearFilters = document.querySelector("#clearFilters");
const productsCount = document.querySelector("#productsCount");
const productsEmpty = document.querySelector("#productsEmpty");
const displayProducts = [...products].reverse();

function normalizeText(value) {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function populateCategoryFilter() {
  const categories = [...new Set(displayProducts.map((product) => product.category))];

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.append(option);
  });
}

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

function getFilteredProducts() {
  const searchTerm = normalizeText(productSearch.value.trim());
  const selectedCategory = categoryFilter.value;

  return displayProducts.filter((product) => {
    const searchableText = normalizeText(
      [product.name, product.category, product.description, product.benefits.join(" ")].join(" ")
    );
    const matchesSearch = !searchTerm || searchableText.includes(searchTerm);
    const matchesCategory = !selectedCategory || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
}

function updateProductsCount(count) {
  productsCount.textContent =
    count === 1 ? "1 produto encontrado" : `${count} produtos encontrados`;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();

  productsGrid.innerHTML = filteredProducts.map(createProductCard).join("");
  productsEmpty.hidden = filteredProducts.length > 0;
  updateProductsCount(filteredProducts.length);
}

function clearProductFilters() {
  productSearch.value = "";
  categoryFilter.value = "";
  renderProducts();
}

populateCategoryFilter();
productSearch.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
clearFilters.addEventListener("click", clearProductFilters);
renderProducts();
