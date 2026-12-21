require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const shortid = require('shortid')
const app = express()
const Categoria = require('./cat.controller')
const {Auth, isAuthenticated, isAdmin} = require ('./auth.controller')
const port = process.env.PORT || 3000
const Users = require('./user.model')
const Forms = require('./form.model')
const { sendMail, sendMaildelet, sendMailnuevo } = require('./mailer');
const swaggerUi = require('swagger-ui-express')
const YAML = require('yamljs')
const openapi = YAML.load(`${__dirname}/openapi.yaml`)

mongoose.connect(
	process.env.MONGODB_URI,
	{
	  useNewUrlParser: true,
	  useUnifiedTopology: true,
	  serverSelectionTimeoutMS: 10000
	}
  )
	.then(() => console.log('Conexión exitosa a MongoDB'))
	.catch(err => console.error('Error al conectar a MongoDB:', err))
  

app.use(express.json())

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi))

app.get('/categorias',isAuthenticated, Categoria.list)
app.post('/categorias', isAuthenticated, Categoria.create)
app.put('/categorias/:id',isAuthenticated, Categoria.update)
app.patch('/categorias/:id',isAuthenticated, Categoria.update)
app.delete('/categorias/:id',isAuthenticated, Categoria.destroy)

app.get('/users', isAuthenticated, async (req, res) => {
    try {
        const users = await Users.find({}, 'nombre') 
        res.json(users)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
})

app.get('/formu', isAuthenticated, async (req, res) => {
    try {
        const forms = await Forms.find(
            { estado: "Pendiente", para: req.user.nombre }, 
            { cortid: 1, de: 1, para: 1, nombre: 1, categoria: 1, fecha: 1, estado: 1, _id: 1 } 
        );
        
        res.json(forms);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.get('/formuu', isAuthenticated, async (req, res) => {
    try {
        const forms = await Forms.find(
            { estado: "Pendiente", de: req.user.nombre }, 
            
        );
        
        res.json(forms);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/useru', isAuthenticated, async (req, res) => {
    try {
        const users = await Users.find({}, 'nombre email role');
        
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/forhist', isAdmin, async (req, res) => {
    try {
        const forms = await Forms.find().sort({ _id: -1 });
        
        res.json(forms);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/infous/:id', isAuthenticated, async (req, res) => {
    

    try {
        const { id } = req.params;
        const users = await Users.findOne({ _id: id }, 'nombre email role');

        if (!users) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.delete('/delus/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;

        const user = await Users.findOne({ _id: id })

        if (!user) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        await Users.deleteOne({ _id: id });

        res.json({ message: "Usuario eliminado correctamente" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.get('/gol/:id', isAuthenticated, async (req, res) => {
    

    try {
        const { id } = req.params;
        const forms = await Forms.findOne({ _id: id });

        if (!forms) {
            return res.status(404).json({ message: 'Formulario no encontrado' });
        }

        res.json(forms);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.get('/bus/:id', isAuthenticated, async (req, res) => {
    

    try {
        const { id } = req.params;
        const forms = await Forms.findOne({ cortid: id });

        if (!forms) {
            return res.status(404).json({ message: 'Formulario no encontrado' });
        }

        res.json(forms);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});






    app.put('/solu/:id', isAuthenticated, async (req, res) => {
        try {
            const form = await Forms.findOne({ _id: req.params.id });

            if (!form) {
                return res.status(404).json({ message: 'Formulario no encontrado' });
            }

            if (req.user.role !== 'Adm' && req.user.nombre !== form.para) {
                return res.status(403).json({ message: 'No autorizado para solucionar esta solicitud' });
            }

            form.estado = 'Solucionado';
            form.fechafin = new Date().toISOString().split('T')[0];
            await form.save();

            try {
                const destinatario = await Users.findOne({ nombre: form.de });

                if (!destinatario) {
                    console.warn(`No se encontró usuario con nombre: ${form.de}`);
                } else {
                    await sendMail(
                        destinatario.email,
                        'Solicitud solucionada',
                        '',
                        destinatario,
                        form
                    );
                }
            } catch (mailErr) {
                console.error('Solicitud solucionada pero falló el correo:', mailErr.message);
            }

            res.status(200).json({ message: 'Formulario actualizado' });
        } catch (error) {
            console.error('Error al actualizar solicitud:', error);
            res.status(500).json({ message: 'Error al actualizar solicitud' });
        }
    });

app.delete('/formu/:id', isAuthenticated, async (req, res) => {
    try {
        const { id } = req.params;

        const form = await Forms.findOne({ _id: id })

        if (!form) {
            return res.status(404).json({ message: "Formulario no encontrado" });
        }

        if (req.user.role !== 'Adm' && req.user.nombre !== form.de && req.user.nombre !== form.para) {
            return res.status(403).json({ message: 'No autorizado para eliminar esta solicitud' });
        }

        form.fechafin = new Date().toISOString().split('T')[0];

        try {
            const destinatario = await Users.findOne({ nombre: form.para });
            if (destinatario) {
                await sendMaildelet(
                    destinatario.email,
                    'Solicitud Eliminada',
                    'Se ha eliminado una solicitud',
                    destinatario,
                    form
                );
            }
        } catch (mailErr) {
            console.error('Solicitud eliminada pero falló el correo:', mailErr.message);
        }

        await Forms.deleteOne({ _id: id });

        res.json({ message: "Formulario eliminado correctamente" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});




app.post('/nformularios', isAuthenticated, async (req, res) => {
    try {
        const { para, nombre, desc, categoria, dpts } = req.body;
		const id = shortid.generate();
		
        const nuevoFormulario = new Forms({
            cortid: id, // Generar un ID único
            de: req.user.nombre, // Tomamos el usuario en sesión
            para,
            nombre,
            desc,
            categoria,
            dpts
        });

        const destinatario = await Users.findOne({nombre:para});
        if (!destinatario) {
            console.warn(`No se encontró usuario con nombre: ${para}`);
            return res.status(404).json({ message: 'Usuario destinatario no encontrado' });
        }

        await nuevoFormulario.save();

        try {
            await sendMailnuevo(
                destinatario.email,
                'Nueva solicitud',
                '',
                destinatario,
                nuevoFormulario
            );
        } catch (mailErr) {
            console.error('Solicitud guardada pero falló el correo:', mailErr.message);
        }

        res.status(201).json({ message: "Formulario guardado con éxito" });


        
    } catch (error) {
        res.status(500).json({ error: "Error al guardar el formulario", details: error.message });
    }

    
});





app.post('/login', Auth.login)
app.post('/register', isAdmin, Auth.register)

app.use(express.static('app'))

app.get('/', (req, res) => {
	res.sendFile(`${__dirname}/index.html`)
})
app.get('*', (req, res) => {
	res.status(404).send('Esta página no existe :(')
})

app.listen(port, () => {
	console.log('Arrancando la aplicación!')
})
