const express = require('express');
const User = require('../models/user');
const userRoute = express.Router();

//add user
userRoute.post('/add', async (req, res)=> {
  try {
    let newuser = new User(req.body);
    let result=await newuser.save();
    res.status(200).send({user:result, msg:"user added successfully"});
  } catch (error) {
    res.status(400).send({msg:"user not added", error});
  }

});



//get all users

userRoute.get('/', async (req, res)=> {
  try {
    let users = await User.find();
    res.status(200).send({users: users, msg:"users selected successfully"});
  } catch (error) {
    res.status(400).send({msg:"users not found", error});
  }
});


//get user by id

userRoute.get('/:id', async (req, res)=> {
  try {
    let user = await User.findById(req.params.id);
    res.status(200).send({user: user, msg:"user selected successfully"});
  } catch (error) {
    res.status(400).send({msg:"user not found", error});
  }
});



//update user

userRoute.put('/:id', async (req, res)=> {
  try {
    let user = await User.findByIdAndUpdate(req.params.id, req.body, {_id: req.params.id},
        {$set:{...req.body}});
    res.status(200).send({user: user, msg:"user updated successfully"});
  } catch (error) {
    res.status(400).send({msg:"user not updated", error});
  }

});


//delete user 

userRoute.delete('/:id', async (req, res)=> {
  try {
    let user = await User.findByIdAndDelete(req.params.id);
    res.status(200).send({msg:"user deleted successfully"});
  } catch (error) {
    res.status(400).send({msg:"user not deleted", error});
  }
});


module.exports = userRoute;