require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const Users = require('./user.model')

const run = async () => {
	const email = process.env.ADMIN_EMAIL
	const password = process.env.ADMIN_PASSWORD
	const nombre = process.env.ADMIN_NOMBRE || 'Administrador'

	if (!email || !password) {
		console.error('Falta ADMIN_EMAIL o ADMIN_PASSWORD en .env')
		process.exit(1)
	}

	await mongoose.connect(process.env.MONGODB_URI, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	})

	const existing = await Users.findOne({ email })

	if (existing) {
		existing.role = 'Adm'
		existing.nombre = nombre
		await existing.save()
		console.log(`Usuario existente actualizado a Adm: ${email}`)
	} else {
		const salt = await bcrypt.genSalt()
		const hashed = await bcrypt.hash(password, salt)
		await Users.create({
			email,
			password: hashed,
			nombre,
			role: 'Adm',
			salt,
		})
		console.log(`Administrador creado: ${email}`)
	}

	await mongoose.disconnect()
}

run().catch(err => {
	console.error('Error al sembrar administrador:', err.message)
	process.exit(1)
})
