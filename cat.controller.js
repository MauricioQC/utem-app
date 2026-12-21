const Categorias = require('./categoria-model')

const Categoria = {
	list: async (req, res) => {
		try {
			const categorias = await Categorias.find()
			res.status(200).send(categorias)
		} catch (err) {
			res.status(500).json({ message: err.message })
		}
	},
	create: async (req, res) => {
		try {
			const categoria = new Categorias(req.body)
			await categoria.save()
			res.status(201).send('categoria creado!')
		} catch (err) {
			res.status(500).json({ message: err.message })
		}
	},
	update: async (req, res) => {
		try {
			const categoria = await Categorias.findByIdAndUpdate(req.params.id, req.body, { new: true })
			if (!categoria) {
				return res.status(404).json({ message: 'Categoria no encontrada' })
			}
			res.status(204).send('cat act')
		} catch (err) {
			res.status(500).json({ message: err.message })
		}
	},
	destroy: async (req, res) => {
		try {
			const { id } = req.params
			const categoria = await Categorias.findOne({ _id: id })
			if (!categoria) {
				return res.status(404).json({ message: 'Categoria no encontrada' })
			}
			await Categorias.deleteOne({ _id: id })
			res.status(204).send('eliminando categoria :(')
		} catch (err) {
			res.status(500).json({ message: err.message })
		}
	}
}

module.exports = Categoria
