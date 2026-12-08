const student = [
    {name: "sara", score: 18, field: "tajrobi"},
    {name: "mina", score: 17, field: "tajrobi"},
    {name: "bahar", score: 15, field: "riazi"},
    {name: "maryam", score: 20, field: "riazi"}
];
function getPassed (list, fieldName){
    return list.filter(function(item){
        return item.field === fieldName && item.score >= 10;
    });   
};

function addBonus(list, bonus){ 
    return list.map(function(item){
    let newScore = item.score + bonus;
    if (newScore > 20){newScore = 20;}
    return{...item,score: newScore };
});
};
function getAverage(list){
    let total= list.reduce(function(sum,item){
        return sum + item.score;
},0);
    return total / list.length;
}
const passed = getPassed(student,"tajrobi");
const add = addBonus(passed,2);
const avearage = getAverage(add)
console.log(passed);
console.log(add);
console.log(avearage);