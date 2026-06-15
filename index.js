const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

let revenue = 0;
let leads = 0;

app.get('/', (req, res) => {
  res.send('Brille System Online');
});

app.get('/dashboard', (req, res) => {
  res.json({
    revenue,
    leads,
  });
});

app.post('/webhook/whop', (req, res) => {
  const event = req.body;

  if (event.type === 'payment.succeeded') {
    revenue += Number(event.data?.amount || 0);
  }

  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Running on ${PORT}`);
});
