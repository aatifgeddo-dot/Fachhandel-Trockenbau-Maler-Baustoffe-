 Product array matching the SQL 'products' table
const products = [
  {
    product_id: 1,
    product_name: "Gipskartonplatte GKB 12.5mm (2000x1250mm)",
    category: "Trockenbau",
    description: "Standard-Bauplatte für Innenausbau, Trennwände und Deckenverkleidung",
    price_eur: 9.50,
    stock_quantity: 250,
    unit: "Platte"
  },
  {
    product_id: 2,
    product_name: "CW-Metallständerprofil 75mm (3000mm)",
    category: "Trockenbau",
    description: "Verzinktes Stahlblechprofil für stabile Trockenbau-Ständerwände",
    price_eur: 6.80,
    stock_quantity: 400,
    unit: "Stück"
  }
  // Add products 3-5 here using the same object structure
];

// Render products into the HTML container
function displayProducts(productList) {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  productList.forEach(product => {
    const card = `
      <div class="product-card" style="border: 1px solid #ccc; padding: 15px; margin: 10px; border-radius: 8px;">
        <span style="background: #eee; padding: 3px 8px; border-radius: 4px; font-size: 12px;">${product.category}</span>
        <h3>${product.product_name}</h3>
        <p>${product.description}</p>
        <p><strong>Preis:</strong> ${product.price_eur.toFixed(2)} € / ${product.unit}</p>
        <p><strong>Lagerbestand:</strong> ${product.stock_quantity} ${product.unit}</p>
      </div>
    `;
    container.innerHTML += card;
  });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  displayProducts(products);
});

 Product array matching the SQL 'products' table
const products = [
  {
    product_id: 1,
    product_name: "Gipskartonplatte GKB 12.5mm (2000x1250mm)",
    category: "Trockenbau",
    description: "Standard-Bauplatte für Innenausbau, Trennwände und Deckenverkleidung",
    price_eur: 9.50,
    stock_quantity: 250,
    unit: "Platte"
  },
  {
    product_id: 2,
    product_name: "CW-Metallständerprofil 75mm (3000mm)",
    category: "Trockenbau",
    description: "Verzinktes Stahlblechprofil für stabile Trockenbau-Ständerwände",
    price_eur: 6.80,
    stock_quantity: 400,
    unit: "Stück"
  }
  // Add products 3-5 here using the same object structure
];

// Render products into the HTML container
function displayProducts(productList) {
  const container = document.getElementById("products-container");
  container.innerHTML = "";

  productList.forEach(product => {
    const card = `
      <div class="product-card" style="border: 1px solid #ccc; padding: 15px; margin: 10px; border-radius: 8px;">
        <span style="background: #eee; padding: 3px 8px; border-radius: 4px; font-size: 12px;">${product.category}</span>
        <h3>${product.product_name}</h3>
        <p>${product.description}</p>
        <p><strong>Preis:</strong> ${product.price_eur.toFixed(2)} € / ${product.unit}</p>
        <p><strong>Lagerbestand:</strong> ${product.stock_quantity} ${product.unit}</p>
      </div>
    `;
    container.innerHTML += card;
  });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  displayProducts(products);
});

