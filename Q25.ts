interface Management{
    addStudent()
    removeStudent()
}
abstract class Institute {
    name:string
    constructor(name:string) {
        this.name=name
    }

    getInstituteType(){
        console.log();
        
    }
}
class School extends Institute implements Management{
    addStudent() {
        console.log(this.name);
        
    }
    removeStudent() {
        console.log(this.name);
        
    }

}