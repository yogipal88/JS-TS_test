class Book{
    title:string
    author:string
    price:number
    publisher:number

    constructor(title:string,author:string,price:number,publisher:number){
        this.title=title
        this.author=author
        this.price=price
        this.publisher=publisher
    }
    displayInfo(){
        console.log("Book title is ",this.title,"publish in ",this.publisher,"Written by ",this.author,"and the price of this book ",this.price);
    }
}
const b1=new Book("Alan Wake","Yogesh",500,2026)
console.log(b1.displayInfo());
