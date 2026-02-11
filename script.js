//    let response = await fetch('https://fakestoreapi.com/products/1');
//         let data = await response.json();
//         console.log(data);



let getProduct = async() => {
    try{
        let response = await fetch('https://fakestoreapi.com/products/1');
        let data = await response.json();
        console.log(data);
    }catch(error){
        console.log(error); 
    }
}   
getProduct();
console.log("khan");

setTimeout(() => {
    console.log("setTimeout");
}, 2000);
