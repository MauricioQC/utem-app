const mongoose = require('mongoose') 


const Users = mongoose.model('User', {
	email: { type: String, required: true, minLength: 3 },
	password:{ type: String, required: true, minLength: 3 },
	nombre:{ type: String, required: true, minLength: 3 },
	role:{ type: String, required: true, minLength: 3 },
	salt: { type: String, required: true, minLength: 5 },
})

module.exports = Users
