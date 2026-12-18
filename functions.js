import { getProds } from "./database/getprods.js";

const contadorProd = [0, 0];
let prodsData = { oversized: [], compress: [] };
const productsById = new Map();
let nextProductId = 0;

const over = document.querySelector(".c-over");
const comp = document.querySelector(".c-comp");
const arrowO = document.querySelector(".c-arrow-over");
const arrowC = document.querySelector(".c-arrow-comp");
const productDetails = document.querySelector(".pdetails");
const productDetailsImage = productDetails?.querySelector(".pdimage");
const productDetailsTitle = productDetails?.querySelector(".pdtitle");
const productDetailsPrice = productDetails?.querySelector(".pdval p");
const productDetailsSize = productDetails?.querySelector(".pdtam p");
const productDetailsDescription = productDetails?.querySelector(".pddesc p");
const productDetailsClose = productDetails?.querySelector(".pdclose");
let lastProductTrigger = null;

function getListaPorIndex(index) {
  return index === 0 ? prodsData.oversized : prodsData.compress;
}

function addProds(type, index, arrow) {
  if (!type || !arrow || arrow.classList.contains("is-removing")) return;

  const lista = getListaPorIndex(index);

  if (contadorProd[index] >= lista.length) {
    const lastContainer = type.querySelector(".container-prod:last-of-type");
    if (!lastContainer) return;

    const style = window.getComputedStyle(lastContainer);
    arrow.classList.add("is-removing");
    lastContainer.style.overflow = "hidden";

    const animation = lastContainer.animate([
      {
        height: style.height,
        paddingTop: style.paddingTop,
        paddingBottom: style.paddingBottom,
        marginTop: style.marginTop,
        marginBottom: style.marginBottom,
        opacity: 1,
        transform: "translateY(0)"
      },
      {
        height: "0px",
        paddingTop: "0px",
        paddingBottom: "0px",
        marginTop: "0px",
        marginBottom: "0px",
        opacity: 0,
        transform: "translateY(-8px)"
      }
    ], {
      duration: 300,
      easing: "ease-in",
      fill: "forwards"
    });

    animation.onfinish = () => {
      contadorProd[index] -= Number(lastContainer.dataset.productCount);
      lastContainer.remove();
      arrow.classList.remove("is-reversed", "is-removing");
    };
    return;
  }

  const last = contadorProd[index];
  const container = document.createElement("div");
  container.setAttribute("class", "container-prod");

  const lote = lista.slice(last, last + 3);
  container.dataset.productCount = lote.length;

const html = lote.map((prod) => {
  const productId = String(++nextProductId);
  productsById.set(productId, prod);

  return `
    <div class="card-prod">
      <div class="prod-dimg">
        <img src="${prod.src}" class="product-image" alt="${prod.nome}">
      </div>
      <div class="prod-info">
        <div>
          <div class="p-nome">
            <p class="pp-nome">${prod.nome}</p>
          </div>
          <div class="p-val">
            <p>${prod.val}</p>
          </div>
        </div>
        <div class="p-btn">
          <button class="product-details-trigger" type="button" data-product-id="${productId}">Ver Mais</button>
        </div>
      </div>
    </div>
  `;
}).join("");

  contadorProd[index] += lote.length;
  container.insertAdjacentHTML("beforeend", html);
  type.append(container);

  if (contadorProd[index] >= lista.length) {
    arrow.classList.add("is-reversed");
  }
}

async function iniciar() {
  try {
    prodsData = await getProds();
    console.log("Todos:", prodsData);

    addProds(over, 0, arrowO);
    addProds(comp, 1, arrowC);
  } catch (err) {
    console.error("Erro ao iniciar produtos:", err);
  }
}

iniciar();

function formatProductDetail(value, fallback) {
  if (Array.isArray(value)) return value.join(", ") || fallback;
  if (typeof value === "string" || typeof value === "number") {
    return String(value) || fallback;
  }
  return fallback;
}

function openProductDetails(button) {
  const product = productsById.get(button.dataset.productId);
  if (!product || !productDetails) return;

  const description = product.descricao ?? product.description ?? product.desc;
  const size = product.tamanho ?? product.tam ?? product.size;

  productDetailsImage.src = product.src ?? "";
  productDetailsImage.alt = product.nome ?? "Imagem do produto";
  productDetailsTitle.textContent = product.nome ?? "Produto";
  productDetailsPrice.textContent = formatProductDetail(product.val, "Preço sob consulta");
  productDetailsSize.textContent = formatProductDetail(size, "Não informado");
  productDetailsDescription.textContent = formatProductDetail(description, "Mais informações em breve.");

  const headerBottom = document.querySelector(".header")?.getBoundingClientRect().bottom ?? 0;
  productDetails.style.setProperty("--header-bottom", `${Math.max(0, headerBottom)}px`);
  lastProductTrigger = button;
  productDetails.classList.remove("is-closing");
  productDetails.hidden = false;
  productDetails.setAttribute("aria-hidden", "false");
  document.body.classList.add("product-details-open");
  productDetailsClose.focus();
}

function closeProductDetails() {
  if (!productDetails || productDetails.hidden) return;

  if (productDetails.classList.contains("is-closing")) return;

  productDetails.classList.add("is-closing");
  document.body.classList.remove("product-details-open");
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const trigger = target.closest(".product-details-trigger");
  if (trigger instanceof HTMLButtonElement) {
    openProductDetails(trigger);
    return;
  }

  if (target.closest(".pdbackground, .pdclose")) {
    closeProductDetails();
  }
});

productDetails?.addEventListener("animationend", (event) => {
  if (event.target !== productDetails.querySelector(".pdcard")) return;
  if (event.animationName !== "product-details-fade-out") return;

  productDetails.classList.remove("is-closing");
  productDetails.hidden = true;
  productDetails.setAttribute("aria-hidden", "true");
  document.body.classList.remove("product-details-open");
  lastProductTrigger?.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProductDetails();
});

arrowO?.addEventListener("click", () => {
  addProds(over, 0, arrowO);
});

arrowC?.addEventListener("click", () => {
  addProds(comp, 1, arrowC);
});

window.addEventListener("scroll", () => {
  updHeader(window.scrollY);
});

function updHeader(scroll) {
  const header = document.querySelector(".header");
  if (!header) return;

  if (scroll > 30) {
    header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.6)";
    header.style.opacity = 0.9;
  } else {
    header.style.boxShadow = "none";
  }
}