const products = [
    {name : "book", price : 1000},
    {name : "pen", price : 2000},
    {name : "backpack", price : 1500}
];
function applyDiscount(list, amount){
    return list.map(function(item){
        let newPrice = item.price - amount;
        if (newPrice < 0){newPrice = 0 };
    return {...item, price : newPrice};
    })
};
function getTotal(list){
    let total = list.reduce(function(sum, item){
        return sum + item.price;
    },0)
    return total;
};
const discount = applyDiscount(products, 1100);
const totalPrice = getTotal(discount);
console.log(discount);
console.log(totalPrice);