class Student{
    name:string
    age:number

    constructor(name:string,age:number){
        this.name=name
        this.age=age
    }

    displayInfo(){
        console.log(this.name+" "+this.age);
    }
}
const s=new Student("Tom",22)
console.log(s.displayInfo());
