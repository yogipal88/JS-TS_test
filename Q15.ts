class Library{
    static totalBooks:number=0
    bookList:string

    constructor(bookList:string){
        this.bookList=""
    }
    showDetails():void{
        console.log(Library.totalBooks);
    }
}
const l=new Library("Alan Wake")
l.showDetails()