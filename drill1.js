const prouducts = [{title :"economy", price : 200000, category: "konkori"},
    {title : "programing", price : 4600000, category : "konkori"},
    {title : "game", price : 1000, category: "call of diuty"}

];
let selectedCategory = "konkori";
let maxPrice = 450000;
const filltred = prouducts.filter(function(item){
    return item.category === selectedCategory && item.price <= maxPrice; });
let discont = 5000;
const discontedProducted = prouducts.map(function(item){
    return {
        title : item.title,
        category : item.category,
        price : item.price - discont};
    });
console.log(discontedProducted);
console.log(filltred);