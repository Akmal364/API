const productsBox = document.querySelector('#products');

const inp = document.querySelector('.input');
const select = document.querySelector('.choose');

const btnPrice = document.querySelector('.price');
const btnRating = document.querySelector('.rating');
const btnCount = document.querySelector('.count');

const light = document.querySelector('#light');
const dark = document.querySelector('#dark');
const menu = document.querySelector('body')

let products = [];

fetch('https://fakestoreapi.com/products')
    .then(res => res.json())
    .then(data => {
        products = data;

        renderProducts(products);
    });


function renderProducts(arr) {
    productsBox.innerHTML = '';

    arr.forEach(item => {
        const box = document.createElement('div');
        box.classList.add('product');

        box.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p class="prices">$${item.price}</p>
      <p class="category">${item.category}</p>
      <p class='rate' >Rating: ${item.rating.rate}</p>
      <p class='counts'>Count: ${item.rating.count}</p>
    `;

        productsBox.appendChild(box);
    });
}

btnPrice.addEventListener('click', () => {
    renderProducts(
        products.sort((a, b) => {
            if (a.price > b.price) {
                return 1
            } else if (a.price < b.price) {
                return -1
            }
        }), );
});

btnRating.addEventListener('click', () => {
    renderProducts(
        products.sort((a, b) => {
            if (a.rating.rate > b.rating.rate) {
                return 1
            } else if (a.rating.rate < b.rating.rate) {
                return -1
            }
        }), );
});

btnCount.addEventListener('click', () => {
    renderProducts(
        products.sort((a, b) => {
            if (a.rating.count > b.rating.count) {
                return 1
            } else if (a.rating.count < b.rating.count) {
                return -1
            }
        }), );
});

select.addEventListener('change', (event) => {
    event.preventDefault();
    const value = event.target.value;

    let filter;
    if (value === 'All') {
        filter = products;
    } else {
        filter = products.filter((carsFilter) => carsFilter.category === value);
    }

    renderProducts(filter);
});


inp.addEventListener('input', (event) => {
    const inputValue = event.target.value.toLowerCase();

    const searchNewProducrs = products.filter((product) =>
        product.title.toLowerCase().includes(inputValue)
    );

    renderProducts(searchNewProducrs);
});

const setTheme = (theme) => {
    if (theme === 'dark') {
        dark.style.display = 'none';
        light.style.display = 'block';
        menu.classList.add('show')

        localStorage.setItem('theme', 'dark');
    } else {
        light.style.display = 'none';
        dark.style.display = 'block';
        menu.classList.remove("show")
        localStorage.setItem('theme', 'light');

    }
};

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
}

dark.addEventListener('click', () => setTheme('dark'));
light.addEventListener('click', () => setTheme('light'));