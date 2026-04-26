const products = [
{id:1,name:"Apple",price:50,image:"images/apple.jpg"},
{id:2,name:"Banana",price:30,image:"images/banana.jpg"},
{id:3,name:"Tomato",price:40,image:"images/tomato.jpg"},
{id:4,name:"Potato",price:25,image:"images/potato.jpg"},
{id:5,name:"Milk",price:35,image:"images/milk.jpg"},
{id:6,name:"Bread",price:45,image:"images/bread.jpg"},
{id:7,name:"Orange",price:60,image:"images/orange.jpg"},
{id:8,name:"Rice",price:90,image:"images/rice.jpg"},
{id:9,name:"Chips",price:20,image:"images/chips.png"},
{id:10,name:"Eggs",price:70,image:"images/eggs.jpg"},
{id:11,name:"Onion",price:35,image:"images/onion.jpg"},
{id:12,name:"Juice",price:55,image:"images/juice.jpg"},
{id:13,name:"Cheese",price:80,image:"images/cheese.jpg"},
{id:14,name:"Butter",price:65,image:"images/butter.jpg"},
{id:15,name:"Yogurt",price:40,image:"images/yogurt.jpg"},
{id:16,name:"Sugar",price:50,image:"images/sugar.jpg"}
// {id:17,name:"Salt",price:20,image:"images/salt.jpg"},
// {id:18,name:"Tea",price:75,image:"images/tea.jpg"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(items){
const list=document.getElementById("productList");
if(!list) return;

list.innerHTML="";

items.forEach(p=>{
list.innerHTML += `
<div class="card">
<img src="${p.image}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>
<button onclick="addToCart(${p.id})">Add</button>
</div>
`;
});
}

/* Add product with quantity system */
function addToCart(id){

const existing = cart.find(item => item.id === id);

if(existing){
existing.qty += 1;
}else{
const item = products.find(p => p.id === id);
cart.push({...item, qty:1});
}

localStorage.setItem("cart",JSON.stringify(cart));
alert("Added to cart");
}

function displayCart(){

const cartItems=document.getElementById("cartItems");
const totalPrice=document.getElementById("totalPrice");

if(!cartItems) return;

cartItems.innerHTML="";
let total=0;

cart.forEach((item,index)=>{

total += item.price * item.qty;

cartItems.innerHTML += `
<div class="card">
<h3>${item.name}</h3>
<p>₹${item.price}</p>

<p>Qty: ${item.qty}</p>

<button onclick="increaseQty(${index})">+</button>
<button onclick="decreaseQty(${index})">-</button>
<button onclick="removeItem(${index})">Remove</button>

<p>Subtotal: ₹${item.price * item.qty}</p>
</div>
`;
});

totalPrice.innerText="Total: ₹"+total;
}

/* Increase quantity */
function increaseQty(index){
cart[index].qty += 1;
localStorage.setItem("cart",JSON.stringify(cart));
location.reload();
}

/* Decrease quantity */
function decreaseQty(index){

if(cart[index].qty > 1){
cart[index].qty -= 1;
}else{
cart.splice(index,1);
}

localStorage.setItem("cart",JSON.stringify(cart));
location.reload();
}

/* Remove completely */
function removeItem(index){
cart.splice(index,1);
localStorage.setItem("cart",JSON.stringify(cart));
location.reload();
}

/* Search */
function startSearch(){

const input=document.getElementById("searchInput");
const loader=document.getElementById("loader");

if(!input) return;

const value=input.value.trim().toLowerCase();

loader.style.display="block";
loader.innerHTML="🔍 Searching...";

setTimeout(()=>{

if(value===""){
displayProducts(products);
loader.style.display="none";
return;
}

const filtered = products.filter(p =>
p.name.toLowerCase().includes(value)
);

displayProducts(filtered);
loader.style.display="none";

},500);
}

document.addEventListener("keydown",function(e){
if(e.key==="Enter"){
startSearch();
}
});
const form = document.getElementById("checkoutForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let cart = JSON.parse(localStorage.getItem("cart")) || [];

if(cart.length === 0){
alert("Your cart is empty. Please add products first.");
location.href = "index.html";
return;
}

alert("Order Placed Successfully");

localStorage.removeItem("cart");

location.href = "index.html";

});

}