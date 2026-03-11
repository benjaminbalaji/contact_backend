// these are the routes where for contacts where each route have its own work
const express = require('express')

// we use this express.Router() for sending all into one after that we use middleware for combining
const router = express.Router();

// for structured file maintainence we sepearted the route file and its function as seperate file and that is this we use destructuring
const { getContacts, getoneContact, putContact, createContact, deleteContact } = require("../controller/contactController");

// it is token allows verified users can modify the contacts
const tokenValidate = require('../middleware/tokenValidate');
router.use(tokenValidate)  // implementing the middleware inside it is a function for middleware

// each router represents each function for contact management inside them is function for handling the request and response
router.get('/', getContacts)

router.get('/:id', getoneContact)

router.put('/:id', putContact)

router.delete('/:id', deleteContact)

router.post('/', createContact)

// can be also written like this
// short method but little confusing
// router.get('/', getContacts).post('/', createContact)
// router.get('/:id', getoneContact).put('/:id', putContact).delete('/:id', deleteContact)

// for exporting the function and can be imported by mentioning the file name 
module.exports = router