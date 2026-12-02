
let getProducts= ()=>{
        let products=fetch('https://dummyjson.com/products?limit=24')
        .then((res)=>{
        if(!res.ok) {throw new Error('Error')};
        return res.json()
        })
        .then((data)=>{
            
            console.log(data.products);
            return data.products;
        })
        .catch((err)=>console.log(err));
        return products;
    };
    (async ()=>{
  
         let result=await getProducts();
        let container=document.querySelector('.container');
    console.log(result);
    result.map((data)=>{
       console.log(data.title);
       let card=document.createElement("div")
         card.classList.add("card"); 
       card.innerHTML=`<h1>${data.title}</h1>
       <p>${data.description.split(' ').slice(0,50).join(' ')}</p>
       <img src=${data.images[0]} alt=${data.title} width="200" height="200">`
    //    document.body.appendChild(card);
    container.appendChild(card);


    // Trigger animation after 500ms of appending the card
   setTimeout(() => {
       card.classList.add("show");
   }, 500);


    });
   
        
    })();