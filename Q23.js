const books=[100,200,400,250]
const filterBookPrice=function(price){
    return books.filter((price)=>{
        return price<400
    })
}
console.log(filterBookPrice());
