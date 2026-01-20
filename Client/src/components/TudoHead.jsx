import React, { useState } from 'react'
import TudoBody from './TudoBody'
import axios from "axios";

const API_URL = "http://localhost:5000/api/todo";


// function TudoHead({datas,setDatas,setAllData}) {
function TudoHead({ data, setData, datas, setDatas, setAllData, alldata, editInput,
   setEditInput, editIndex, setEditIndex, idCounter, setIdCounter ,fetchtask}) {  


 function Onhandlechange(e) {
    setData(e.target.value)

 }



  //  POST user
    async function onhandlesubmit() {
        if (!data) return;
    // if (!data) return
    //    let newTask = {
    //   id: idCounter,       // UNIQUE ID
    //   text: data,
    //   done: false
    // }

   let res= await axios.post(API_URL, {text: data });

   console.log(res,"asdfghjk");
   setDatas(prev =>[...prev,res.data])

    // let temp = [...datas, newTask]
    // setDatas(temp)
    //   setIdCounter(idCounter + 1) 
    // setAllData(temp)
    // setData("")
    // fetchtask()
    setData("")
  }

  
  
  // function updateTask() {
  //   if (editIndex === null) return
  //   let Update = [...datas]
  //   Update[editIndex].text = editInput 
  //   setDatas(Update)
  //   setEditInput("")
  //   setEditIndex(null)
  //     setAllData(Update) // ⭐ ADD THIS LINE
  // }
  

// function updateTask() {
//   let updated = alldata.map(item =>
//     item.id === editIndex ? { ...item, text: editInput } : item
//   )

//   setDatas(updated)
//   setAllData(updated)

//   setEditInput("")
//   setEditIndex(null)
// }


async function updateTask() {
 let res =  await axios.put(`${API_URL}/update/${editIndex}`, {
    text: editInput,
  });

  setEditInput("");
  setEditIndex(null);
  // fetchtask();
    setDatas(res.data.todo)

}


  
  return (
    <>
    <div className="app">
        <h2 className="heading">To-Do List</h2>
         <div className="input-section">
          <input
            onChange={Onhandlechange}
            value={data}
            type="text"
            placeholder="Enter a new task..."
            className="todo-input"
          />
          <button onClick={onhandlesubmit} className="add-btn">Add</button>
        </div>

         {editIndex !== null && (
        <div className="edit-section">
          <input
            value={editInput}
            onChange={(e) => setEditInput(e.target.value)}
            type="text"
            placeholder="Edit your task..."
          />
          <button onClick={updateTask}>Update</button>
        </div>
      )}
      
        </div>
        
       
       </>
  )
}

export default TudoHead