async function getUsers(url) {
    try {
        const res = await fetch(url);
        if (!res.ok){
            throw new Error("HTTP Error: " + res.status);
        }
        const users = await res.json();
        const summary = users.map(function(item){
            return{name: item.name, email: item.email};
        });
        console.log(summary);
    } catch(err){
        console.log("error", err.message);
    }
    
}
getUsers("https://jsonplaceholder.typicode.com/users");