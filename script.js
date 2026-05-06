let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* UPDATE CART */
function updateCart() {
  document.getElementById("cart").innerText = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* ADD TO CART */
function addToCart(name, price) {
  cart.push({ name, price });
  updateCart();
}

/* OPEN CART */
function openCart() {
  document.getElementById("cartModal").classList.remove("hidden");

  const list = document.getElementById("cartList");
  list.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    total += item.price;
    list.innerHTML += `<li>${item.name} - ${item.price} so'm</li>`;
  });

  list.innerHTML += `<hr><b>💰 Jami: ${total} so'm</b>`;
}

/* CLOSE CART */
function closeCart() {
  document.getElementById("cartModal").classList.add("hidden");
}

/* PRODUCTS */
const products = [
  {name:"Ayollar Futbolka 1", price:120000, cat:"Ayol", img:"https://tse1.mm.bing.net/th/id/OIP.cDZtj-p245l_yoLFPrsxfgHaFW?rs=1&pid=ImgDetMain&o=7&rm=3"},
  {name:"Ayollar Ko‘ylak 2", price:180000, cat:"Ayol", img:"https://data.daryo.uz/media/2021/02/h1.jpg"},
  {name:"Ayollar Ko‘ylak 3", price:200000, cat:"Ayol", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT37hSELk8qyXmUsUQHWAy3uYRflQ18_BBEWA&s"},
  {name:"Ayollar Kurtka 4", price:350000, cat:"Ayol", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeMcDGV61qSzxabOi-jSQMCAI4pqsDufRWOA&s"},
  {name:"Ayollar Shim 5", price:150000, cat:"Ayol", img:"https://asset.openshop.uz/uploads/media/image/product/original/2026/03/06/4f7e652d-6953-4b10-a18e-7ee34225c236.jpg"},

  {name:"Erkak Futbolka 1", price:130000, cat:"Erkak", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNUdJfZR4m5oOQWyXOLyvQZ-j_mSWz8vRxpA&s"},
  {name:"Erkak Shim 2", price:220000, cat:"Erkak", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwEY-nZrlIZ0TpssJgPthWeRd19sfTFmERlA&s"},
  {name:"Erkak Kurtka 3", price:400000, cat:"Erkak", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx7Y0AllqaBVZmVA6GRuSwMZkRf0AttMZ8SQ&s"},
  {name:"Erkak Ko‘ylak 4", price:170000, cat:"Erkak", img:"https://olcha.uz/image/675x900/products/supplier/stores/1/2023-05-19/EwRQNI1QdECKeOOdNaD1ATfwCfmOKqFbJBLizWwJZtm7u0dXUoXegd2Hc6Tp.jpg"},
];

const container = document.getElementById("container");

/* RENDER */
function render(list) {
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>💰 ${p.price} so'm</p>
        <p>${p.cat}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">
          Savatga qo‘shish
        </button>
      </div>
    `;
  });
}

render(products);
updateCart();

/* SEARCH */
document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(value)
  );

  render(filtered);
});