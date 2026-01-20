const express = require("express");
const todoroute =require("../Server/routes/Todoroute")
const cors = require("cors");


const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use("/api/todo",todoroute)


// // Temporary data (mock database)
// let todo = [];

// // GET all users
// app.get("/todo", (req, res) => {
//   console.log("inside fun");
//   res.json(todo);
// });


// // POST new user
// app.post("/todo", (req, res) => {
//    if(!req.body.text)
//     return
   
//   const Newtask = {
//     id: Date.now(),
//     text: req.body.text,
//     done: false,
//   };

//   todo.push(Newtask);
//   res.status(201).json(Newtask);
// });



// // DELETE user
// app.delete("/todo/:id",(req,res)=>{
//   let id=req.params.id
//   todo= todo.filter(item=>item.id!=id)
//   // console.log("tasks",tasks);
//   res.json({ message: "User deleted" ,todo});
//   // console.log("tasks RESSSS",res);
// // console.log(req,"reqqqq");

   
// });




// // put status-update complete

// app.put("/todo/:id", (req, res) => {
// let id=req.params.id


// todo=todo.map(item=>{
//   if(item.id==id){
//     return{...item,done:!item.done}
//   }

//   return item;
// })
//   res.json({ message: "Task updated" ,todo:todo});
// });





// ///showcompleted
// app.get("/todo/showcompleted/:val",(req,res)=>{
//   let Newtodo=[]
// const val = req.params.val
// if(val=="completed"){
//   Newtodo=todo.filter((item)=>item.done == true )
// }
// else if(val == "Notcompleted"){
//   Newtodo=todo.filter((item)=>item.done==false)
// }
// else{
//   Newtodo=todo
// }
// res.json(Newtodo)
// })

// // UPDATE text
// app.put("/todo/update/:id", (req, res) => {
//   const id = Number(req.params.id);

//   todo = todo.map(item =>
//     item.id === id ? 
//     { ...item, text: req.body.text } 
//     : item
//   );

//   res.json({ message: "Task text updated",todo });
// });


app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});





