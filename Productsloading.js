function carregarProdutos() {
  fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(produtos => {
      const container = document.getElementById('produtos');

      for (let i = 0; i < produtos.length; i++) {
        const p = produtos[i];

        container.innerHTML += `
          <div class="col-md-4 col-lg-3">
            <div class="card h-100">
              <img src="${p.image}" class="card-img-top p-3" alt="${p.title}" style="height: 200px; object-fit: contain;">
              <div class="card-body d-flex flex-column">
                <h5 class="card-title">${p.title}</h5>
                <p class="card-text text-truncate">${p.description}</p>
                <a href="#" class="btn btn-primary mt-auto">R$ ${p.price.toFixed(2)}</a>
              </div>
            </div>
          </div>
        `;
      }
    });
}

carregarProdutos();

