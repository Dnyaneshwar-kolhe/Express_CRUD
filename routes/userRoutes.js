const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.get("/",userController.getUsers);

router.get("/:id",userController.getUsersById);

router.post("/",userController.addUsers);

router.put("/:id",userController.upadteUsers);

router.delete("/:id",userController.deleteUsers);


module.exports = router;
