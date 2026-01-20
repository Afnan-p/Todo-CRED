const express = require("express");
const {userget,newuser,deleteuser,statusupdate,showcompleted,update} =require("../controllers/Todocontroller")
const router =express.Router();



router.get("/",userget);
router.post("/",newuser);
router.delete("/:id",deleteuser);
router.put("/:id",statusupdate);
router.get("/showcompleted/:val",showcompleted);
router.put("/update/:id",update);


module.exports =router;