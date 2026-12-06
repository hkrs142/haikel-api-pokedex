const express = require('express')

// appel de la fonction express pour créer une instance de notre application 
//la variable app represente notre serveur web
const app = express()

// indique sur quel port le serveur écoute les requêtes envoyées par les clients 
const port = 3000

// définit la route get pour le chemin "/"
app.get('/', (req, res) => {
    //renvoie une chaine de caratères "Hello, Express"
    res.send('Hello, Express')
})

// Demarre le seveur 
app.listen(port, () => {
    console.log(`Serveur demarré sur le port http://localhost:${port}`)
})

