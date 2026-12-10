const express = require('express')
const { randomInt } = require('crypto')

// appel de la fonction express pour créer une instance de notre application 
//la variable app represente notre serveur web
const app = express()

// indique sur quel port le serveur écoute les requêtes envoyées par les clients 
const port = 3000

const pokemons = [
    {id: 1, nom: 'Bulbizarre', type: 'Plante'},
    {id: 2, nom: 'Salamèche', type: 'Feu'},
    {id: 3, nom: 'Carapuce', type: 'Eau'},
    {id: 4, nom: 'Pikachu', type: 'Electrique'},
    {id: 5, nom: 'Goupix', type: 'Feu'},
]


app.use('/', (req, res, next) => {
    console.log(`${req.method} ${req.url}`)
   
    next()
})

// définit la route get pour le chemin "/"
app.get('/', (req, res) => {
    //renvoie une chaine de caratères "Hello, Express"
    res.send('Hello, Express')
})

//Renvoi la liste de pokemeons 
app.get('/api/pokemons', (req, res) => {
    const  type  = req.query.type

    if (type) {
        const resultat = pokemons.filter(p => p.type === type)
        return res.json(resultat)
    }

    res.json(pokemons)
})

// Renvoie un pokemon aléatoire
app.get('/api/pokemons/aleatoire', (req, res) => {
    const index = randomInt(pokemons.length)

    res.json(pokemons[index])
})

app.get('/api/pokemons/:id', (req, res) => {
    const id = Number(req.params.id)
    const pokemon = pokemons.find(p => p.id === id)

    if(Number.isNaN(id)) {
        return res.status(400).json({ error: 'L\'ID doit être un nombre ' })
    }

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon non trouvé' })
    }
    res.json(pokemon)
})

app.use((req, res, next ) => {
res.status(404).json({ message: "Ressource non trouvée" })

})

// Demarre le seveur 
app.listen(port, () => {
    console.log(`Serveur demarré sur le port http://localhost:${port}`)
})

 