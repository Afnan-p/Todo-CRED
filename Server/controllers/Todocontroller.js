// Temporary data (mock database)
let todo = [];


// GET all users

const userget=(req, res) => {
  console.log("inside fun");
  res.json(todo);
};

// POST new user

const newuser=  (req, res) => {
   if(!req.body.text)
    return
   
  const Newtask = {
    id: Date.now(),
    text: req.body.text,
    done: false,
  };

  todo.push(Newtask);
  res.status(201).json(Newtask);
};

// DELETE user

const deleteuser=(req,res)=>{
  let id=req.params.id
  todo= todo.filter(item=>item.id!=id)
  // console.log("tasks",tasks);
  res.json({ message: "User deleted" ,todo});
  // console.log("tasks RESSSS",res);
// console.log(req,"reqqqq");

   
};

// put status-update complete
const statusupdate=(req, res) => {
let id=req.params.id


todo=todo.map(item=>{
  if(item.id==id){
    return{...item,done:!item.done}
  }

  return item;
})
  res.json({ message: "Task updated" ,todo:todo});
};


///showcompleted

const showcompleted=(req,res)=>{
  let Newtodo=[]
const val = req.params.val
if(val=="completed"){
  Newtodo=todo.filter((item)=>item.done == true )
}
else if(val == "Notcompleted"){
  Newtodo=todo.filter((item)=>item.done==false)
}
else{
  Newtodo=todo
}
res.json(Newtodo)
};

// UPDATE text

const update=(req, res) => {
  const id = Number(req.params.id);

  todo = todo.map(item =>
    item.id === id ? 
    { ...item, text: req.body.text } 
    : item
  );

  res.json({ message: "Task text updated",todo });
};


module.exports={userget,newuser,deleteuser,statusupdate,showcompleted,update}