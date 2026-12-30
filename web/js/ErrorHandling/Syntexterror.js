// Syntex erorr
function syntexErorr() {
    try {
       
     let user = JSON.parse("{ 'name': 'harry'; 'age': 23 }");
     let name = "jack"
        // Must be between 0 and 100
        console.log("try block call=>",u);
        console.log("user name=",name)
    } catch (error) {
        console.log("catch block call+>", error.name, "-", error.message);
    }
}

syntexErorr();