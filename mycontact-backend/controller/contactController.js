const asyncHandler = require('express-async-handler');
const contact = require('../schema/contactSchema.js');
const { errHandler } = require('../middleware/errorHandler.js');

// these are the actual functions that are used into the routes
// we use async becoz the data might come late thats why and use the asyncHandler as well 
// use await when getting the response from the mongodb
//@access private 
const getContacts = asyncHandler(async (req, res) => {
    try {
        // here in the find we done a major part where respected user contacts only shown not others
        // we used the req.user.id where the middleware add the data with request 
        const alldata = await contact.find({user_id: req.user.id});
        res.status(200).json(alldata);
    } catch (error) {
        res.status(404).send(error.message);
    }
});

//@access private 
const getoneContact = asyncHandler(async (req, res) => {
    try {
        const contacti = await contact.findById(req.params.id);
        if(!contacti){
            // if the data not exist then response will be 404 not found and throws an error named "Not found" 
            // same goes to all
            res.status(404)
            throw new Error("Not found")
        }
        res.status(200).send(contacti);
    } catch (error) {
        res.status(404).send(error.message);
    }
    // res.status(200).json({ message: `Contact No.${req.params.id}:` })
}); 

//@access private 
const putContact = asyncHandler(async (req, res) => {
    try {
        const id = req.params.id;
        const {name, number} = req.body;
        const contact = await contact.findById(id)
        if(!contact){
            res.status(400)
            throw new Error("Number not exist")
        }

        if(req.user.id == contact.user_id.toString()){
            res.status(403)
            throw new Error("User dont have permission to do that")
        }

        const result = await contact.findByIdAndUpdate(
            id,
            {name ,number}
        )
        res.status(200).send(result);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

//@access private 
const createContact = asyncHandler(async (req, res) => {
     try {
        const {name , number} = req.body;
        if(!number || !name){
            res.status(400)
            throw new Error("Enter all the fields");
        }
        const alreadyExists = await contact.findOne({number});
        if(alreadyExists){
            res.status(400)
            throw new Error("Number already exists");
            
        }
        const newUser = await contact.create({
            user_id: req.user.id,
            name,
            number
        });
       res.status(201).json({ message: 'New Contact created', contact: newUser });
       console.log(newUser);
    } catch (error) {
         res.status(500).send(error.message);
    }
    // res.status(201).json({ message: 'Create Contact' });
});

//@access private 
const deleteContact = asyncHandler(async (req, res) => {
    try {
        const contact = await contact.findById(id)
        const deletedContact = await contact.findByIdAndDelete(req.params.id);
        if(!contact){
            res.status(400)
            throw new Error("Number not exist")
        }
        
         if(req.user.id == contact.user_id.toString()){
            res.status(403)
            throw new Error("User dont have permission to do that")
        }
        if(!deletedContact){
            res.status(404);
            throw new Error("contact not found")
        }
        res.status(200).json({"Contact Deleted": deletedContact})
    } catch (error) {
        res.status(500).send(error.message)
    }
});

module.exports = { getContacts, getoneContact, putContact, createContact, deleteContact};