function getBookInfo<T>(info:T):T  {
    return info
}
let Book1=getBookInfo<string>("Name of the Book is Alan Wake")
let Book2=getBookInfo<number>(100)
console.log(Book1);
console.log(Book2);

