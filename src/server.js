import app from './app.js'
import sequelize from './db/connect.js'

const startServer = async () => {
  try {
    console.log('Conectando a la base de datos....')
    await sequelize.authenticate()
    await sequelize.sync({ force: false }) // sincronizar los modelos con la base de datos
    console.log('Base de datos conectada')
    console.log('El servidor se esta inicializando')
    app.listen(app.get('port'), () => {
      console.log(`Server listening on port 3000 http://localhost:${app.get('port')}`);
    }) // localhost:3000 -> escucha el servidor
  } catch (error) {
    console.log('Algo paso', error)
    process.exit(1) // salir del proceso
  }
}

startServer()
