class Product {
  constructor(id, name, category, price, discount, internalCode, createdAt = new Date()) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.price = price;
    this.discount = discount;
    this.internalCode = internalCode;
    this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
  }

  toJSON() {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const day = String(this.createdAt.getDate()).padStart(2, '0');
    const month = months[this.createdAt.getMonth()];
    const year = this.createdAt.getFullYear();
    const formattedDate = `${day}-${month}-${year}`;

    const discountedPrice = Number((this.price * (1 - this.discount / 100)).toFixed(2));

    return {
      id: this.id,
      name: this.name,
      category: this.category,
      price: discountedPrice,
      createdAt: formattedDate
    };
  }
}

const form = document.getElementById('product-form');
const rawOutput = document.getElementById('raw-output');
const jsonOutput = document.getElementById('json-output');

function renderProduct() {
  const id = Number(document.getElementById('id').value);
  const name = document.getElementById('name').value;
  const category = document.getElementById('category').value;
  const price = Number(document.getElementById('price').value);
  const discount = Number(document.getElementById('discount').value);
  const internalCode = document.getElementById('internalCode').value;
  const createdAt = document.getElementById('createdAt').value;

  const product = new Product(id, name, category, price, discount, internalCode, createdAt);

  rawOutput.textContent =
    `id: ${product.id}\n` +
    `name: "${product.name}"\n` +
    `category: "${product.category}"\n` +
    `price: ${product.price}\n` +
    `discount: ${product.discount}%\n` +
    `internalCode: "${product.internalCode}"\n` +
    `createdAt: ${product.createdAt.toDateString()}`;

  const jsonString = JSON.stringify(product, null, 2);
  jsonOutput.textContent = jsonString;
  console.log(jsonString);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  renderProduct();
});

renderProduct();