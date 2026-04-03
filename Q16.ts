class Category{
    categoryName:string
    categoryCode:number
    description:string

    constructor(categoryName:string,categoryCode:number,description:string){
        this.categoryName=categoryName
        this.categoryCode=categoryCode
        this.description=description
    }
    displayCategory(){
        console.log(this.categoryName,this.categoryCode,this.description);
        
    }
}
const c=new Category("Book",12,"Horror")
console.log(c.displayCategory());
