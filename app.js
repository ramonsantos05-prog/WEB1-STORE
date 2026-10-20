import express from 'express'
import 'dotenv/config';

const porta = process.env.PORT;


const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World')
});

app.get('/produtos', (req, res) => {
  res.json(produtos)
});

app.get('/produtos/:id', (req, res) => {
  const id = req.params.id;
  const produto = produtos.find(p => p.id === parseInt(id));
  if (produto) {
    res.json(produto);
  } else {
    res.status(404).json({ error: 'Produto não encontrado' });
  }
});

app.listen(porta, () => {
  console.log('Server is running on http://localhost:' + porta)
})