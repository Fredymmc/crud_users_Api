import express from 'express';
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import routes from './routes/index.js';
import { errorHandler } from './middlewares/errorHandler.js'

// import path from 'path';
// import { fileURLToPath } from 'url';

const app = express();

//configuraciones
app.set('port', 3000);

app.use(cors())
app.use(helmet())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// Routes
app.use('/', routes);

// Error handler
app.use(errorHandler)

//npm i cors helmet morgan

export default app;