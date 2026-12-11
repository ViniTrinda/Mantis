let prodsCache = null;

export async function getProds() {
  if (prodsCache) {
    return prodsCache;
  }

  const resposta = await fetch("http://localhost:3000/api/prods");
  if (!resposta.ok) {
    throw new Error(`Falha ao buscar prods: ${resposta.status}`);
  }

  const dados = await resposta.json();

  // Aqui fica no formato exato que você quer: prods.oversized e prods.compress
  const prods = {
    oversized: dados.oversized ?? [],
    compress: dados.compress ?? []
  };

  prodsCache = prods;
  return prods;
}