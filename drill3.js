const mycart = [
    {id : 1, title : "ball", price : 1000, qty : 3},
    {id : 2, title: "doll", price : 1999, qty : 5},
    {id : 3, title : "car", price : 2099, qty : 8}
];
let precent = 20;
function applayPrecentDiscount(items,precent){
    return items.map(function(item){
    let newPrice = item.price-(item.price * precent / 100);
    return {...item , price: newPrice };
});
}

function getInvoice(items) {
    const totalQty = items.reduce(function(sum, item){
    return sum + item.qty},0);
    const totalAmount = items.reduce(function(sum, item){
    return sum + item.price * item.qty},0);
    return {totalQty: totalQty, totalAmount: totalAmount};

};

const discounted = applayPrecentDiscount(mycart, 20);
const invoice= getInvoice(discounted);
console.log(discounted);
console.log(invoice);

