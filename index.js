import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
const app = express();
dotenv.config();

app.use(express.json());
app.use(cors());

app.use('/', (req, res) => {
  res.send({message: 'Servidor corriendo correctamente'});
});

app.get('/nose', (req, res)=>{
    res.status(200).json({
      message: 'Solo se que nada se pero si se quien sabe'
    });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('Servidor corriendo en el puerto 3000');
});
