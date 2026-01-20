import React, { useState } from 'react'
import axios from "axios";
const API_URL = "http://localhost:5000/api/todo";

// function TudoBody({ datas, setDatas, alldata, setEditInput, setEditIndex }) {
function TudoBody({datas,setDatas,setAllData,alldata,setEditInput, setEditIndex,fetchtask}) {
 


  

 async  function del(id) {
    // let result = alldata.filter(item => item.id !== id)
    // let result2 = datas.filter(item => item.id !== id)
    // setDatas(result2)
    // setAllData(result)


    let res= await axios.delete(`${API_URL}/${id}`);
    // fetchtask()
    setDatas(res.data.todo)
    console.log(res,"dataaaaaa");
    

  }





  // function onCompleted(index) {
  //   let complete = [...datas]
  //   complete[index].done = !complete[index].done
  //   setDatas(complete)
  //    setAllData(complete) // ⭐ Add
  // }

    async function onCompleted(id) {
     let res = await axios.put(`${API_URL}/${id}`);
    setDatas(res.data.todo)

    // fetchtask()


    // let updated = alldata.map(item =>
    //   item.id === id ? { ...item, done: !item.done } : item
    // )
    // let updated1 = datas.map(item =>
    //   item.id === id ? { ...item, done: !item.done } : item
    // )

    // setDatas(updated1)
    // setAllData(updated)
  }

  // function editTask(index) {
  //   let key = datas[index]
  //   // console.log(key,"keyyyyyyy");
  //   setEditInput(key.text)
  //   console.log(key,"keyyyyyyy");
  //   setEditIndex(index)
  // }
    function editTask(id) {
    let task = alldata.find(item => item.id === id)
    setEditInput(task.text)
    setEditIndex(task.id);
  }
    

  // function Completedtasks(val) {
  //   // let temp =[...datas]
  //   if (val === true) {

  //     let result = alldata.filter((item) => item.done === val)
  //     console.log(result, "trueeeee");
  //     setDatas(result)
  //   }
  //   else {
  //     let result = alldata.filter((item) => item.done === val)
  //     setDatas(result)

  //   }

  // }
    async function Completedtasks(val) {
     let res= await axios.get(`${API_URL}/showcompleted/${val}`);
      console.log(res,"sdfghjkl;");
      setDatas(res.data)
      
  
    }


  function SetAllData() {
    //  let result = alldata.filter((item) => item)  
    //     console.log(result,"trueeeee");
    setDatas(alldata)
  }

  

  return (
    <div className="apps">
      
         <div className='filter-section'>  <button onClick={() => Completedtasks("completed")} className="filter-btn">
        Show Completed Tasks
      </button>
        <button onClick={() => Completedtasks("Notcompleted")} className="filter-btn">
          Not Completed Tasks
        </button>
        <button onClick={SetAllData} className="filter-btn">
          All Tasks
        </button>
        </div>
        <div className="task-list">
          {
            datas.map((val) => (
              
              <div key={val.id} className="all">
                <div className="text">
                 <p style={{ color: "black" }} key={val.id}>
                  </p>
                <span >
                  {val.done ? <del>{val.text}</del> : val.text}
                </span>
                </div>
                <div className="button">
                <button onClick={() => del(val.id)} className="delete-btn">Delete</button>
                <button onClick={() => onCompleted(val.id)} className="complete-btn">
                  {val.done ? "Undo" : "Complete"}
                </button>
                <button onClick={() => editTask(val.id)} className="edit-btn">Edit</button>
              
           </div>
              </div>
             
            ))}
        </div>

      </div>
   
   
  )
}

export default TudoBody