const orders = [
    {id : 1, customer : "sara", amount : 1000, status : "paid"},
    {id : 2, customer : "sahar", amount : 2000, status : "canceled"},
    {id : 3, customer : "bahar", amount : 5000, status : "canceled"}
];

function getPaidOrders(list, status){
    return list.filter(function(item){
      return item.status === "paid";
    });
};

function addTax(list,taxPercent){
    return list.map(function(item){
        let newAmount = item.amount +(item.amount * taxPercent);
    return {...item, amount : newAmount};
});
}

function getTotalRevenue(list){
    let totalAmount = list.reduce(function(sum, item){
        return sum + item.amount; 
    },0);
    return totalAmount;
}
const situation = getPaidOrders(orders);
const tax = addTax(situation, 0.1);
const sumAmount = getTotalRevenue(tax);
console.log(situation);
console.log(tax);
console.log(sumAmount);