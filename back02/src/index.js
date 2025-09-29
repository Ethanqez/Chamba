
import express from 'express';
import db from './database.js';
import conectionMiddleware from './middleware/conection.middleware.js';
import indexRouter from './routers/index.route.js';

db();
const app = express();
app.use(express.json());
app.use(conectionMiddleware); 
app.use(indexRouter);

const PORT = 4040;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 
