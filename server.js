const express = require('express')

const app = express()

app.use(express.json())

app.listen(3000)

const cadastro = []

app.get("/pets", (req,res) => {
    res.json(cadastro)

})



app.post("/pets", (req,res) =>{
    const nome = req.body.nome                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    
    const especie = req.body.especie
    const idade = req.body.idade

    cadastro.push(
        {

        nome,
        especie,
        idade,

        }
    )
    res.json({
        cadastro
    })
})
