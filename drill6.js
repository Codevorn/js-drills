async function getProducts(url){
    try{
        const res = await fetch(url);
        const data = await res.json();
        function getPrice(products,midPrice){
            return products.filter(function(item){
                return(item.price >= midPrice)
        })}
        const newPrice = getPrice(data,50);
        console.log(newPrice);
    } catch (err){
        console.log("error", err.message);
    }
};

getProducts("https://wrong-address-12345.invalid");
