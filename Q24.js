const bookOrders=[
    {orderPrice:1000,Product:"Book1"},
    {orderPrice:2000,Product:"Book2"},
]
function TotalSales(orderList){
    let total=0
    for (let i = 0; i < orderList.length; i++) {
       total += orderList[i].orderPrice;
    }
    return total
}
console.log(TotalSales);


