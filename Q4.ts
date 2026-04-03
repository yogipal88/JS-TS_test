class Book{
    title:string
    author:string
    price:number

    constructor(title:string,author:string,price:number){
        this.title=title
        this.author=author
        this.price=price
    }

    displayInfo(){
        console.log("Book title is ",this.title,"was Written by ",this.author,"and this book price is Rs",this.price);
    }
}
const b=new Book("Alan Wake","Yogi",1500)
console.log(b.displayInfo());
