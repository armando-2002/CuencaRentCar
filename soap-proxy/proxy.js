const express = require('express');
const axios = require('axios');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3001;
app.use(bodyParser.text({ type: '*/*' }));
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Content-Type, SOAPAction, Accept");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  if (req.method === "OPTIONS") return res.sendStatus(200);
  next();
});
app.post('/proxy', async (req, res) => {
  try {
    const soapAction = req.headers['soapaction'] || '';
    const response = await axios.post(
      'http://wscuencaarriendoautos.runasp.net/WS_GestionArriendoAutos.asmx',
      req.body,
      {
        headers: {
          'Content-Type': 'text/xml; charset=utf-8',
          'SOAPAction': `"${soapAction}"` 
        },
        validateStatus: () => true 
      }
    );
    res.status(response.status).send(response.data);
  } catch (err) {
    console.error("Error en el proxy:", err);
    res.status(500).send(err.toString());
  }
});
app.listen(PORT, () => console.log(`Proxy corriendo en http://localhost:${PORT}`));
