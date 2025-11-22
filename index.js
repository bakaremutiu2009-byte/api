const productContainer = document.querySelector("#productContainer");

const fetchProduct = () => {
  fetch("https://dummyjson.com/products")
    .then((response) => response.json())
    .then((data) => {
      console.log(data.products);
      products = data.products.slice(0, 15);
      products.forEach((p) => {
        const productEl = document.createElement("div");
        productEl.classList.add("produt");
        
        productEl.innerHTML = `<img src=${p.thumbnail}>
          <h3 class="heading">${p.title}</h3>
          <p>${p.description.substring(0,60)}...</p>
          <span>${p.price}</span>
          <div class="btn"><button>add to cart</button></div>
          <div class="brand">${p.category}</div>`;
        
        productContainer.appendChild(productEl);
      });
    })
    .catch((error) => console.error(error));
};

fetchProduct();