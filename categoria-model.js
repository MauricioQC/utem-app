const mongoose = require('mongoose') 


const Categorias = mongoose.model('Categoria', {
	id :{ type: Number,required : true, minLength:1},
	name: { type: String, required: true, minLength: 3 },
})

module.exports = Categorias
