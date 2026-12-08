const cart = [
    {id : 1, title: "apricots" , price : 20000, qty: 10},
    {id : 2 , title : "orange", price: 10000, qty: 15},
    {id: 3 ,title: "apple", price: 4000, qty: 9},
    {id: 4, title: "peach", price: 63000, qty: 17}
];
let discount = 5000;
const safeCard = cart.map(function(item) {
    let newPrice = item.price - discount;
    if (newPrice < 0) { 
        newPrice = 0;
    }
    return {
    ...item,
    price: newPrice,
}});

let targetId = 2;
let foundItem = cart.find(function(item){
    return item.id === 2;
});

let totalPrice = cart.reduce(function(sum,item){
    return sum + item.price * item.qty;

},0);
console.log(safeCard);
console.log(targetId);
console.log(totalPrice);