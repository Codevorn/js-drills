const books = [
    { title : "red", price : 100},
    {title : "blue", price : 2000}
];
function getExpensive(list, minPrice){
    return list.filter(function(item){
        return item.price >= minPrice
    })
};
const expesiveBooks = getExpensive(books,250);
console.log(expesiveBooks); 