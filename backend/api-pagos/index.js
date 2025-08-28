const { json } = require("body-parser");

const express = requiere (' express');
const app = express();
app.use(express.json());

app.post('/tranferir', (req, res) => {
    const{usuario_id, meta_id, monto} = 
    req.body;

    res,json({sucess:true, usuario_id,meta_id,monto, fecha:new Date()});
});
app.listen(4000, () => console.log('API simulada de pagos corriente en un puerto 4000'));