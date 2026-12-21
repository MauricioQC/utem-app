




const closeSession = () => {
	localStorage.removeItem('jwt')
	localStorage.removeItem('role')
	location.reload()
}

const apiFetch = async (url, options = {}) => {
	const response = await fetch(url, options)
	if (response.status === 401) {
		closeSession()
		throw new Error('Sesión expirada')
	}
	return response
}

const loadInitialTemplate = () => {
	const role = localStorage.getItem('role'); 
    const isAdmin = role === 'Adm'; 
	const template = `    
            <div class="custom-container">
                <div class="lefefe">
                    <img src="armenu/Logo-utem-sustenta.png" class="logo" alt="Logo">
                    <a href="#" id="salir" class="salir">salir</a>
                    <p class="primero">Bienvenido</p>
                    <p class="segundo">¿Qué desea realizar?</p>

                    <div class="row w-100">
                        <div class="col-md-4 col1">
                            <p>Agregar solicitud</p>
                            <a href="#">
                                <img id="newsol" src="armenu/uno.PNG" >
                            </a>
                        </div>
                        <div class="col-md-4 col1">
                            <p>Ver lista de solicitudes</p>
                            <a href="#" >
                                <img id="alsol" src="armenu/dos.png" >
                            </a>
                        </div>
                        <div class="col-md-4 col1">
                            <p>Ver solicitud</p>
                            <a href="#">
                                <img id="buscsol" src="armenu/tres.PNG" >
                            </a>
                        </div>
                    </div>

                    ${isAdmin ? `
                        <div class="row w-100">
                            <div class="col-md-6 col2">
                                <p>Administrar usuarios</p>
                                <a href="#">
                                    <img id="usuari" src="armenu/cuatro.PNG" >
                                </a>
                            </div>
                            <div class="col-md-6 col2">
                                <p>Solicitudes históricas</p>
                                <a href="#">
                                    <img id="hst" src="armenu/cinco.PNG" alt="Descripción de la imagen">
                                </a>
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>

            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>

    `;


	const body = document.getElementsByTagName('body')[0]
	body.innerHTML = template

	const salir = document.getElementById('salir')
	if (salir) {
		salir.onclick = (e) => {
			e.preventDefault()
			closeSession()
		}
	}
}





const loadLoginTemplate = () =>{
	

	const template = `

         
    
        <div class="custom-container">
            <div class="left-half">
                <img src="arlogin/Logo-utem-sustenta.png" width="40%" height="auto" alt="Imagen Roja">
                <p>Credenciales:</p>
				<form id="login-form">
                <input name="email" class="input-decorado" placeholder="Usuario">
                <input type="password" class="input-decorado" name="password" placeholder="Contraseña">
                <button type="submit" class="button-19">Ingresar</button>
				</form>
                <div id="error"></div>
				
            </div>
            <div class="right-half">
                <p>Plataforma de solicitudes interdepartamentos</p>
                <img src="arlogin/imagen_2023-11-25_012908871-removebg-preview.png" alt="Imagen Azul">
            </div>
        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
        `;

        const body = document.getElementsByTagName('body')[0]
	    body.innerHTML = template;
	
}




const loadUsers = async () => {
    try {
        const response = await apiFetch('/users', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('jwt') 
            }
        });

        if (!response.ok) {
            throw new Error('Error al obtener los usuarios');
        }

        const users = await response.json();
        const select = document.getElementById('selectus');

        // Limpiar el select antes de agregar los usuarios
        select.innerHTML = '<option value="">Seleccione un usuario</option>';

        // Agregar cada usuario al select
        users.forEach(user => {
            const option = document.createElement('option');
            option.value = user._id; 
            option.textContent = user.nombre;
            select.appendChild(option);
        });

    } catch (error) {
        console.error('Error:', error);
    }
};

const loadnewsolTemplate = () =>{
	

	const template = `
    

  <div class="custom-container">
  
    <div class="lefto">
      <img src="asol/Logo-utem-sustenta.png" width="40%" height="auto" alt="Imagen Roja">
      <p class="prime">añadir solicitud</p>
      
      <div class="cajit">
      <form id="solform">
        <p>Destinatario:</p> 
        <select id="selectus" name="para">
          <option value="">Seleccione un usuario</option>
      </select>
        <p>Nombre</p>
        <input type="text" name="nombre" class="uno" placeholder="introduzca nombre...">
        <p>Descripción</p>
        <input name="desc" type="text" class="dos" placeholder="Breve Descripción de la solicitud">



       <div class="cate">
        <p>categoria</p>
        <select id="miSelect" name="categoria">
           <option value="Depositos ">Depositos</option>
          <option value="Documentos">Documentos</option>
          <option value="Otros">Otros</option>
      </select>
      
      </div>
      <p>Departamentos involucrados</p>
      
        <label><input type="checkbox" class="form-check-input"  name="dpts" value="Informatica"> Informatica</label>
        <label><input type="checkbox" class="form-check-input" name="dpts" value="Plan común"> Plan común</label>
        <label><input type="checkbox" class="form-check-input" name="dpts" value="Mecanica"> Mecanica</label>
        <label><input type="checkbox" class="form-check-input" name="dpts" value="Ciencias"> Ciencias</label>
        <label><input type="checkbox" class="form-check-input" name="dpts" value="Industria"> Industria</label>


      <button type="submit" class="buttono">Enviar</button>

        

        
        
          
      
          
      </form>

      </div>
      
      <a href="" id="goback">volver</a>
    </div>


  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
 `

   const body = document.getElementsByTagName('body')[0]
	body.innerHTML = template
	
}

const alsolTemplate = () =>{
	

	const template = `
    

  <div class="custom-container">
  
    <div class="lefto">
      <p class="prime">ver solicitudes</p>
            
            <div class="cajacajo">
        <a href="#" class="solsol" id="recibidas">Ver solicitudes recibidas</a>
        <a href="#" class="solsol" id="enviadas">Ver solicitudes enviadas</a>
    </div>
    
      
      <a href="" id="goback">volver</a>
    </div>


  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
 `

   const body = document.getElementsByTagName('body')[0]
	body.innerHTML = template

 
}







const recisolTemplate = () =>{
	

	const template = `
    

  <div class="custom-container">
  
    <div class="lefto">
      <p class="prime">ver solicitudes</p>
            
            <div class="container">
             <table id="miTabla" class="display">
                <thead>
                    <tr>
                    <th>cortid</th>
                     <th>Nombre</th>
                     <th>de</th>
                     <th>para</th>
                     <th>fecha</th>
                     <th>estado</th>
                     
                      <th>Acciones</th>
                     </tr>
                </thead>
        <tbody>
        </tbody>
        </table>

    </div>
    
      <div class="modal micromodal-slide" id="modal-detalles" aria-hidden="true">
  <div class="modal__overlay" tabindex="-1" data-micromodal-close>
    <div class="modal__container" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <header class="modal__header">
        <h2 id="modal-title">Detalles</h2>
        <button class="modal__close" aria-label="Cerrar" data-micromodal-close></button>
      </header>
      <main class="modal__content" id="modal-content">
        <!-- Aquí se insertarán los detalles dinámicamente -->
      </main>
      <footer class="modal__footer">
        <button class="modal__btn" data-micromodal-close>Entendido</button>
      </footer>
    </div>
  </div>
</div>
      <a href="" id="goback">volver</a>
    </div>


  </div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
  <script src="https://cdn.datatables.net/2.2.2/js/dataTables.bootstrap5.min.js"></script>
  <script src="https://cdn.datatables.net/2.2.2/js/dataTables.js"></script>
 `

   const body = document.getElementsByTagName('body')[0]
	body.innerHTML = template

  

 
}
 




const cargarDatos = async () => {
    
    const response = await apiFetch('/formu',{
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('jwt') 
            }
        })
    const data = await response.json(); // Convierte la respuesta a JSON
  
   
    if ($.fn.DataTable.isDataTable('#miTabla')) {
        $('#miTabla').DataTable().destroy();
      }
    
      // Inicializamos DataTables con los datos obtenidos
      $('#miTabla').DataTable({
        data: data,
        pageLength: 5,
        columns: [
          { data: 'cortid' },
          { data: 'nombre' },
          { data: 'de' },
          { data: 'para' },
          { data: 'fecha' },
          { data: 'estado' },
          {
            data: null,
            render: function (data, type, row) {
                
              
                return `
                <div class="btn-group" role="group">
                <button class="btn btn-info btn-sm detalles-btn" data-id="${row._id}">detalles</button>
                <button class="btn btn-danger btn-sm eliminar-btn" data-id="${row._id}">Eliminar</button>
                <button class="btn btn-success btn solucionado-btn" data-id="${row._id}">Marcar como solucionado</button>
                </div>`
                

            },
          },
        ],
      });
      $(document).off('click', '.eliminar-btn').on('click', '.eliminar-btn', function() {
        const id = $(this).data('id');
        eliminarFila(id, this);
    });
    $(document).off('click', '.detalles-btn').on('click', '.detalles-btn', function() {
        const id = $(this).data('id');
        mostrarDetalles(id);
    })
    $(document).off('click', '.solucionado-btn').on('click', '.solucionado-btn', function() {
        const id = $(this).data('id');
        cambiarsolucionado(id);
    })
} 
 
window.cambiarsolucionado = async (id) => {
    if (confirm('¿Estás seguro de que quieres marcar como solucionado esta solicitud?')) {
        try {
            const response = await apiFetch(`/solu/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.getItem('jwt')
                }
            });
            
            if (response.ok) {
                Swal.fire({
                    title: 'Solicitud solucionada',
                    text: `Solicitud a sido marcada como solucionada.`,
                    icon: 'success',
                    confirmButtonText: 'OK'
                });
            } else {
                throw new Error('Error al eliminar');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error al eliminar la solicitud');
        }
    }
};

const mostrarDetalles = async (id) => {

    try {
            const response = await apiFetch(`/gol/${id}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': localStorage.getItem('jwt') 
            }
        });

        if (!response.ok) {
            throw new Error(`Error: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();

        Swal.fire({
            title: 'Detalles de solicitud:',
            html: `
                <p><strong>De:</strong> ${data.de}</p>
                <p><strong>Para:</strong> ${data.para}</p>
                <p><strong>Nombre:</strong> ${data.nombre}</p>
                <p><strong>ID:</strong> ${data.cortid}</p>
                <p><strong>descripción:</strong> ${data.desc}</p>
                <p><strong>Categoría:</strong> ${data.categoria}</p>
                <p><strong>departamentos:</strong> ${data.dpts}</p>
                <p><strong>Fecha de ingreso:</strong> ${data.fecha}</p>
                <p><strong>Estado:</strong> ${data.estado}</p>

            `,
            
            confirmButtonText: 'Cerrar'
        });

    } catch (error) {
        console.error('Error al obtener los detalles:', error);
        Swal.fire({
            title: 'Error',
            text: 'No se pudieron cargar los detalles.',
            icon: 'error',
            confirmButtonText: 'Cerrar'
        });
    }
    
    
};

    window.eliminarFila = async (id, buttonElement) => {
        if (confirm('¿Estás seguro de que quieres eliminar esta solicitud?')) {
            try {
                const response = await apiFetch(`/formu/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': localStorage.getItem('jwt')
                    }
                });
                
                if (response.ok) {
                    // Eliminar la fila visualmente
                    const table = $('#miTabla').DataTable();
                    const row = $(buttonElement).closest('tr');
                    table.row(row).remove().draw();
                    
                    alert('Solicitud eliminada correctamente');
                } else {
                    throw new Error('Error al eliminar');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al eliminar la solicitud');
            }
        }
    };

    



    const envisolTemplate = () =>{
	

        const template = `
        
    
      <div class="custom-container">
      
        <div class="lefto">
          <p class="prime">ver solicitudes</p>
                
                <div class="container">
                 <table id="miTablaa" class="display">
                    <thead>
                        <tr>
                        <th>cortid</th>
                         <th>Nombre</th>
                         <th>de</th>
                         <th>para</th>
                         <th>fecha</th>
                         <th>estado</th>
                         
                          <th>Acciones</th>
                         </tr>
                    </thead>
            <tbody>
            </tbody>
            </table>
    
        </div>
        
          
          <a href="" id="goback">volver</a>
        </div>
    
    
      </div>
    
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
      <script src="https://cdn.datatables.net/2.2.2/js/dataTables.bootstrap5.min.js"></script>
      <script src="https://cdn.datatables.net/2.2.2/js/dataTables.js"></script>
     `
    
       const body = document.getElementsByTagName('body')[0]
        body.innerHTML = template
    
      
    
     
    }
    const cargarDatoss = async () => {
    
        const response = await apiFetch('/formuu',{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.getItem('jwt') 
                }
            })
        const data = await response.json(); // Convierte la respuesta a JSON
      
       
        if ($.fn.DataTable.isDataTable('#miTablaa')) {
            $('#miTablaa').DataTable().destroy();
          }
        
          // Inicializamos DataTables con los datos obtenidos
          $('#miTablaa').DataTable({
            data: data,
            pageLength: 5,
            columns: [
              { data: 'cortid' },
              { data: 'nombre' },
              { data: 'de' },
              { data: 'para' },
              { data: 'fecha' },
              { data: 'estado' },
              {
                data: null,
                render: function (data, type, row) {
                  
                    return `<div class="btn-group" role="group">
                <button class="btn btn-info btn-sm detalles-btn" data-id="${row._id}">detalles</button>
                <button class="btn btn-danger btn-sm eliminar-btn" data-id="${row._id}">Eliminar</button>
                

                </div>`;
                },
              },
            ],
          });

          $(document).off('click', '.eliminar-btn').on('click', '.eliminar-btn', function() {
            const id = $(this).data('id');
            eliminarFilaa(id, this);
        });
        $(document).off('click', '.detalles-btn').on('click', '.detalles-btn', function() {
            const id = $(this).data('id');
            mostrarDetalles(id);
    })
    }    
    

    window.eliminarFilaa = async (id, buttonElement) => {
        if (confirm('¿Estás seguro de que quieres eliminar esta solicitud?')) {
            try {
                const response = await apiFetch(`/formu/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': localStorage.getItem('jwt')
                    }
                });
                
                if (response.ok) {
                    // Eliminar la fila visualmente
                    const table = $('#miTablaa').DataTable();
                    const row = $(buttonElement).closest('tr');
                    table.row(row).remove().draw();
                    
                    alert('Solicitud eliminada correctamente');
                } else {
                    throw new Error('Error al eliminar');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al eliminar la solicitud');
            }
        }
    };




    const buscTemplate = () => {
        const template = `
            <div class="custom-container">
                <div class="lefto">
                    <p class="prime">Buscar solicitudes</p>
                    <h2>Ingresa la ID de la solicitud:</h2>
                    <input type="text" id="soInput"  class="inpuu" placeholder="Escribe la ID">
                    <button id="buscarBtn">Buscar</button>   
                    <a href="" id="goback">Volver</a>
                </div>
            </div>
    
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
        `;
    
        const body = document.getElementsByTagName('body')[0];
        body.innerHTML = template;
    
        
        document.getElementById("buscarBtn").addEventListener("click", mostrarso);
    };
    
    const mostrarso = async () => {
        try {
            const id = document.getElementById("soInput").value.trim();
    
            if (!id) {
                return Swal.fire("Error", "Por favor ingresa una ID válida.", "error");
            }
    
            const response = await apiFetch(`/bus/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.getItem('jwt')
                }
            });
    
            if (!response.ok) {
                throw new Error(`Error: ${response.status} - ${response.statusText}`);
            }
    
            const data = await response.json();
    
            Swal.fire({
                title: 'Detalles de solicitud:',
                html: `
                    <p><strong>De:</strong> ${data.de}</p>
                    <p><strong>Para:</strong> ${data.para}</p>
                    <p><strong>Nombre:</strong> ${data.nombre}</p>
                    <p><strong>ID:</strong> ${data.cortid}</p>
                    <p><strong>Descripción:</strong> ${data.desc}</p>
                    <p><strong>Categoría:</strong> ${data.categoria}</p>
                    <p><strong>Departamentos:</strong> ${data.dpts}</p>
                    <p><strong>Fecha de ingreso:</strong> ${data.fecha}</p>
                    <p><strong>Estado:</strong> ${data.estado}</p>
                `,
                confirmButtonText: 'Cerrar'
            });
    
        } catch (error) {
            console.error("Error al buscar la solicitud:", error);
            Swal.fire("Error", "Id no encontrada en los registros.", "error");
        }
    }; 

    const usuariosTemplate = () =>{
	

        const template = `
        
    
      <div class="custom-container">
      
        <div class="lefto">
          <p class="prime">Ver usuarios</p>
                
                <div class="container">
                 <table id="Tablausuarios" class="display">
                    <thead>
                        <tr>
                        <th>Nombre</th>
                         <th>mail</th>
                         <th>role</th>
                         
                          <th>Acciones</th>
                         </tr>
                    </thead>
            <tbody>
            </tbody>
            </table>
    
        </div>
            <button id="botosr">
  <span>Registrar</span>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 74 74"
    height="34"
    width="34"
  >
    <circle stroke-width="3" stroke="black" r="35.5" cy="37" cx="37"></circle>
    <path
      fill="black"
      d="M25 35.5C24.1716 35.5 23.5 36.1716 23.5 37C23.5 37.8284 24.1716 38.5 25 38.5V35.5ZM49.0607 38.0607C49.6464 37.4749 49.6464 36.5251 49.0607 35.9393L39.5147 26.3934C38.9289 25.8076 37.9792 25.8076 37.3934 26.3934C36.8076 26.9792 36.8076 27.9289 37.3934 28.5147L45.8787 37L37.3934 45.4853C36.8076 46.0711 36.8076 47.0208 37.3934 47.6066C37.9792 48.1924 38.9289 48.1924 39.5147 47.6066L49.0607 38.0607ZM25 38.5L48 38.5V35.5L25 35.5V38.5Z"
    ></path>
  </svg>
</button>

          
          <a href="" id="goback">volver</a>
        </div>
    
    
      </div>
    
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
      <script src="https://cdn.datatables.net/2.2.2/js/dataTables.bootstrap5.min.js"></script>
      <script src="https://cdn.datatables.net/2.2.2/js/dataTables.js"></script>
     `
    
       const body = document.getElementsByTagName('body')[0]
        body.innerHTML = template
    
        setTimeout(cargarUsu, 0);
        document.getElementById("botosr").addEventListener("click", regiregis);
    }



    const cargarUsu = async () => {
    
        const response = await apiFetch('/useru',{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.getItem('jwt') 
                }
            })
        const data = await response.json(); 
      
       
        if ($.fn.DataTable.isDataTable('#Tablausuarios')) {
            $('#Tablausuarios').DataTable().destroy();
          }
        
          // Inicializamos DataTables con los datos obtenidos
          $('#Tablausuarios').DataTable({
            data: data,
            pageLength: 5,
            columns: [
              
              { data: 'nombre' },
              { data: 'email' },
              { data: 'role' },
              {
                data: null,
                render: function (data, type, row) {
                  
                    return `<div class="btn-group" role="group">
                
                <button class="btn btn-danger btn-sm elimina-btn" data-id="${row._id}">Eliminar</button>
                

                </div>`;
                },
              },
            ],
          });

          $(document).off('click', '.elimina-btn').on('click', '.elimina-btn', function() {
            const id = $(this).data('id');
            eliminarusu(id, this);
        });
        
    }    


    window.eliminarusu = async (id, buttonElement) => {
        if (confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
            try {
                const response = await apiFetch(`/delus/${id}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': localStorage.getItem('jwt')
                    }
                });
                
                if (response.ok) {
                    
                    const table = $('#Tablausuarios').DataTable();
                    const row = $(buttonElement).closest('tr');
                    table.row(row).remove().draw();
                    
                    alert('Usuario eliminado correctamente');
                } else {
                    throw new Error('Error al eliminar');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('Error al eliminar el usuario');
            }
        }
    };

  



    const histTemplate = () =>{
	

        const template = `
        
    
      <div class="custom-container">
      
        <div class="lefto">
          <p class="prime">Ver solicitudes antiguas</p>
                
                <div class="container">
                 <table id="tblahist" class="display">
                    <thead>
                        <tr>
                        <th>cortid</th>
                         <th>Nombre</th>
                         <th>de</th>
                         <th>para</th>
                         <th>fechafin</th>
                         <th>estado</th>
                         
                          <th>Acciones</th>
                         </tr>
                    </thead>
            <tbody>
            </tbody>
            </table>
    
        </div>
            

          
          <a href="" id="goback">volver</a>
        </div>
    
    
      </div>
    
      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha1/dist/js/bootstrap.bundle.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
      <script src="https://cdn.datatables.net/2.2.2/js/dataTables.bootstrap5.min.js"></script>
      <script src="https://cdn.datatables.net/2.2.2/js/dataTables.js"></script>
     `
    
       const body = document.getElementsByTagName('body')[0]
        body.innerHTML = template
    
        setTimeout(cargarhist, 0);
        
    }
    const cargarhist = async () => {
    
        const response = await apiFetch('/forhist',{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': localStorage.getItem('jwt') 
                }
            })
        const data = await response.json(); 
      
       
        if ($.fn.DataTable.isDataTable('#tblahist')) {
            $('#tblahist').DataTable().destroy();
          }
        
          // Inicializamos DataTables con los datos obtenidos
          $('#tblahist').DataTable({
            data: data,
            pageLength: 5,
            order: [],
            columns: [
              { data: 'cortid' },
              { data: 'nombre' },
              { data: 'de' },
              { data: 'para' },
              { data: 'fechafin'},
              {
                data: 'estado',
                createdCell: function (td, cellData, rowData, row, col) {
                  if (cellData.toLowerCase() === 'pendiente') {
                    $(td).css('color', '#f66565'); // texto marrón
                    $(td).css('font-weight', 'bold');
                  } else if (cellData.toLowerCase() === 'solucionado') {
                    $(td).css('color', '#155724'); // texto verde
                    $(td).css('font-weight', 'bold');
                  }
                }
              },
              {
                data: null,
                render: function (data, type, row) {
                  
                    return `<div class="btn-group" role="group">
                <button class="btn btn-info btn-sm detallesh-btn" data-id="${row._id}">detalles</button>
                
                

                </div>`;
                },
              },
            ],
          });

          
        $(document).off('click', '.detallesh-btn').on('click', '.detallesh-btn', function() {
            const id = $(this).data('id');
            mostrarDetalles(id);
    })
    } 


const gotoNewsolListener = () =>{
	const gotoNewsol = document.getElementById('newsol')
	gotoNewsol.onclick = (e) =>{
		e.preventDefault()
		newsolPage()
        addSolListener()
        gobackListener()
	}
}


const gobackListener = () =>{
	const goback = document.getElementById('goback')
	goback.onclick = (e) =>{
		e.preventDefault()
		loadInitialTemplate();
        gotoNewsolListener();
        gotoallsolListener();
        buscListener();
        usuarioListener();
        histListener();
	}
}


const gotoallsolListener = () =>{
	const gotoallsol = document.getElementById('alsol')
	gotoallsol.onclick = (e) =>{
		e.preventDefault()
		alsolPage()
        
	}
}


const recisolListener = () =>{
	const recisol = document.getElementById('recibidas')
	recisol.onclick = (e) =>{
		e.preventDefault()
		recisolPage()
        cargarDatos()

        
	}
}

const envisolListener = () =>{
	const envisol = document.getElementById('enviadas')
	envisol.onclick = (e) =>{
		e.preventDefault()
		envisolPage()
        cargarDatoss()

        
	}
}
const buscListener = () =>{
	const busc = document.getElementById('buscsol')
	busc.onclick = (e) =>{
		e.preventDefault()
		buscPage()
        

        
	}
}
const usuarioListener = () =>{
	const usr = document.getElementById('usuari')
	usr.onclick = (e) =>{
		e.preventDefault()
		usrPage()
        

        
	}
}
const histListener = () =>{
	const hist = document.getElementById('hst')
	hist.onclick = (e) =>{
		e.preventDefault()
		histPage()
        

        
	}
}
const newsolPage = () =>{
	loadnewsolTemplate()
    loadUsers();
    gobackListener()
	
}

const histPage = () =>{
	histTemplate();
    gobackListener()
	
}





const alsolPage = () =>{
	alsolTemplate();
    recisolListener()
    envisolListener()
    gobackListener()
	
}

const recisolPage = () =>{
	recisolTemplate();
    gobackListener()
	
}
const envisolPage = () =>{
	envisolTemplate();
    gobackListener()
	
}

const buscPage = () =>{
	buscTemplate()
    gobackListener()
	
}

const usrPage = () =>{
	usuariosTemplate()
    gobackListener()
	
}

const checkLogin = () =>
	localStorage.getItem('jwt')

const animalsPage = () => {
    loadInitialTemplate();
    gotoallsolListener();
    buscListener();
    gotoNewsolListener();
    usuarioListener();
    histListener()
};




const addSolListener = () => {
    const SolForm = document.getElementById('solform');

    SolForm.onsubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(SolForm);
        const data = Object.fromEntries(formData.entries());

        
        const checkboxes = Array.from(document.querySelectorAll('input[name="dpts"]:checked'));
        data.dpts = checkboxes.map(checkbox => checkbox.value);
        const selectPara = document.getElementById('selectus');
        data.para = selectPara.options[selectPara.selectedIndex].text;

        const response = await apiFetch('/nformularios', {
            method: 'POST',
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json', 
                'Authorization': localStorage.getItem('jwt') 
            }
        });

        const responseData = await response.json(); 

        if (response.status >= 300) {
            let errorNode = document.getElementById('error');
            if (!errorNode) {
                errorNode = document.createElement('p');
                errorNode.id = 'error';
                errorNode.style.color = 'red';
                SolForm.appendChild(errorNode);
            }
            errorNode.innerText = responseData.error || "Error desconocido";
        } else {
            await Swal.fire({
                title: 'Solicitud enviada',
                text: `Solicitud generada con exito.`,
                icon: 'success',
                confirmButtonText: 'OK'
            });

            SolForm.reset(); //
            animalsPage(); // 
        }
            
        }
    ;
};

const regiregis = () => {
	Swal.fire({
		title: 'Registro',
		html: `
	<style>
		.filter-switch {
			border: 2px solid #ffc000;
			border-radius: 30px;
			position: relative;
			display: flex;
			align-items: center;
			height: 50px;
			width: 100%;
			max-width: 400px;
			overflow: hidden;
			margin: 15px auto;
		}
		.filter-switch input {
			display: none;
		}
		.filter-switch label {
			flex: 1;
			text-align: center;
			cursor: pointer;
			border: none;
			border-radius: 30px;
			position: relative;
			overflow: hidden;
			z-index: 1;
			transition: all 0.5s;
			font-weight: 500;
			font-size: 16px;
			padding: 10px 0;
		}
		.filter-switch .background {
			position: absolute;
			width: 49%;
			height: 38px;
			background-color: #ffc000;
			top: 4px;
			left: 4px;
			border-radius: 30px;
			transition: left 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		}
		#option2:checked ~ .background {
			left: 50%;
		}
		#option1:checked + label[for="option1"],
		#option2:checked + label[for="option2"] {
			color: #212121;
			font-weight: bold;
		}
		#option1:not(:checked) + label[for="option1"],
		#option2:not(:checked) + label[for="option2"] {
			color: #7d7d7d;
		}
	</style>

	<form id="register-form">
		<div>
			<label>Correo</label><br/>
			<input name="email" class="swal2-input" placeholder="correo@ejemplo.com"/>
		</div>
		<div>
			<label>Nombre</label><br/>
			<input name="nombre" class="swal2-input" placeholder="Tu nombre"/>
		</div>

		<div id="firstFilter" class="filter-switch">
			<input checked id="option1" name="role" type="radio" value="Adm" />
			<label class="option" for="option1">Administrador</label>
			<input id="option2" name="role" type="radio" value="Usr" />
			<label class="option" for="option2">Usuario</label>
			<span class="background"></span>
		</div>

		<div>
			<label>Contraseña</label><br/>
			<input name="password" type="password" class="swal2-input" placeholder="********"/>
		</div>
	</form>
`,
		showCancelButton: true,
		confirmButtonText: 'Registrar',
		cancelButtonText: 'Cancelar',
		preConfirm: async () => {
			const form = document.getElementById('register-form');
			const formData = new FormData(form);
			const data = Object.fromEntries(formData.entries());

			try {
				const response = await fetch('/register', {
					method: 'POST',
					body: JSON.stringify(data),
					headers: {
						'Content-Type': 'application/json',
						'Authorization': localStorage.getItem('jwt')
					}
				});

				if (response.status === 401) {
					closeSession();
					throw new Error('Sesión expirada');
				}

				const responseData = await response.text();

				if (response.status >= 300) {
					// Devolvemos un error que SweetAlert mostrará
					throw new Error(responseData);
				} else {
					Swal.fire({
						icon: 'success',
						title: '¡Registro exitoso!',
						text: 'Bienvenido/a',
						confirmButtonText: 'Continuar'
					}).then(() => {
						animalsPage();
					});
				}
			} catch (error) {
				// Lanzar el error hará que se muestre dentro del modal
				Swal.showValidationMessage(error.message);
			}
		}
	});
};
const addLoginListener = () =>{
	const loginForm = document.getElementById('login-form')
	loginForm.onsubmit = async (e) => {
		e.preventDefault()
		const formData = new FormData(loginForm)
		const data = Object.fromEntries(formData.entries())


		const response = await fetch('/login',{
			method : 'POST',
			body : JSON.stringify(data),
			headers: {
				'content-Type': 'application/json',
			}
		})
		const responseData = await response.json()
		if (response.status > 300) {
			const errorNode = document.getElementById('error')
			errorNode.innerHTML = responseData.message
		} else{
			localStorage.setItem('jwt', `Bearer ${responseData.token}`)
			localStorage.setItem('role', responseData.role)
			animalsPage()
		}

	}
}


window.onload = () => {
	const isLoggedIn = checkLogin()
	if(isLoggedIn){
		animalsPage()
		

	}else{
		loadLoginTemplate()
		addLoginListener()
	}
	
}
