class Book {
    book;
    constructor(book){
        this.book="Alan Wake"
    }
}
function validateBookPrice(price){
    try {
        if (Book<0) {
            throw new error("Invalid price")
        } else {
            console.log("price is valid");
        }
    } catch (error) {
        console.log(error.name+":"+error.message);
    }
}
validateBookPrice(1000)