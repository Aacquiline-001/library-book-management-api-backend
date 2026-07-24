const express=require('express');
const router=express.Router();

router.use(express.json());

let books=[];

function validate_book(book,books,exclude_book)
{
    let errors=[];
    const check_book=books.some((b)=>b.id===parseInt(book.id) && b.id!=exclude_book); //returns any book 
    if(check_book)
        errors.push("Book ID already exists");
    if(book.title.trim()==="")
        errors.push("Title cannot be empty");
    if(book.author.trim()==="")
        errors.push("Author cannot be empty");
    if(book.category.trim()==="")
        errors.push("Category cannot be empty");
    if(parseInt(book.price)<=0)
        errors.push("Invalid book price");
    if(book.available !== true && book.available !== false)
        errors.push("Invalid availability status");
    return errors;
}

router.post('/',(req,res)=>{
    let errors=validate_book(req.body,books);
    if(!errors.length)
    {
        books.push(req.body);
        res.status(201).json({"message":"Book added successfully"});
    }
    else{
        res.status(404).json({errors});
    }
    
});

router.get('/',(req,res)=>{
    res.status(200).json({books});
});

router.get('/:id',(req,res)=>{
    const id=req.params.id;
    const book=books.find((b)=>b.id===parseInt(id));
    if(book)
        res.status(200).json({book});
    else
        res.status(404).json('Book not found');
});

router.put('/:id',(req,res)=>{
    const id=req.params.id;
    let errors=validate_book(req.body,books,id);
    const book_index=books.findIndex((b)=>b.id===parseInt(id));
    if(book_index!=-1 && !errors.length)
    {
        books[book_index]=req.body;
        console.log(books[book_index]);
        res.json({"message":"Book updated successfully"});
    }
    else{
        res.status(404).json({errors});
    }
});

router.delete('/:id',(req,res)=>{
    const id=req.params.id;
    const book_index=books.findIndex((b)=>b.id===parseInt(id));
    if(book_index!=-1)
    {
        books.splice(book_index,1);
        console.log(books);
        res.json({"message":"Book deleted successfully"});
    }
    else{
        res.status(404).json("Book not found");
    }
})
module.exports=router;