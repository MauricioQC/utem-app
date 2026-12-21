const mongoose = require('mongoose') 


const Forms = mongoose.model('Form', {
	cortid: { type: String, required: true, minLength: 3 },
	de: { type: String, required: true, minLength: 3 },
	para:{ type: String, required: true, minLength: 3 },
	nombre:{ type: String, required: true, minLength: 3 },
	desc:{ type: String, required: true, minLength: 3 },
	categoria: { type: String, required: true, minLength: 5 },
	dpts: { type: [String], required: true, },
	fecha: { type: String, default: () => new Date().toISOString().split('T')[0] },
	fechafin: { type: String, default:null },
	estado:{ type: String, default: 'Pendiente' },
})

module.exports = Forms
