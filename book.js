let books = {
    title: " Ralia the sugar girl",
    description: "A novel about a girl from a poor background",
    Author :" Taiwo Akinwunmi",
    Reading: true,
    toggleReadingstatus: function(){
        this. reading =!this. reading;
        console.log(this. reading)
    }
}
console.log(books)
books.toggleReadingstatus();//false
books.toggleReadingstatus();//true
