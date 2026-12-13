const express = require('express')
const { randomInt } = require('crypto')
const morgan = require('morgan')


/*
CRUD : Create, Read, Update, Delete

*/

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


app.use(morgan('dev'))
app.use(express.json())

const verifierId = (req, res, next) => {
    const id = Number(req.params.id)

    if(Number.isNaN(id)) {
        return res.status(400).json({ error: 'L\'ID doit être un nombre ' })
    }

    req.id = id
    next()
}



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

// Route test : affiche les donnée envoyées par le client 
app.post('/api/pokemons', (req, res) => {
    const nom = req.body.nom
    const type = req.body.type

            /*
            nom = u ndefined=> !flase => true
            */
    if (!nom || !type) {
         res.status(400).json({ message: 'Le nom et le type sont obligatoires' })
    }

    let idMax = 0
    for (const pokemon of pokemons) {
        if(pokemon.id > idMax) {
            idMax = pokemon.id
        }
    }

    const nouveauPokemon = {id: idMax + 1, nom: nom, type: type}
    pokemons.push(nouveauPokemon)
    res.status(201).json(nouveauPokemon)
})

// Renvoie un pokemon aléatoire
app.get('/api/pokemons/aleatoire', (req, res) => {
    const index = randomInt(pokemons.length)

    res.json(pokemons[index])
})

app.get('/api/pokemons/:id', verifierId, (req, res) => {
  
    const pokemon = pokemons.find(p => p.id === req.id)



    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon non trouvé' })
    }
    res.json(pokemon)
})

/* 
PUT /api/pokemons/:id
PATCH 
*/
//Modifie un pokemon existant
app.put('/api/pokemons/:id', verifierId, (req, res) => {
    const pokemon = pokemons.find(p => p.id === req.id)

    if (!pokemon) {
        return res.status(404).json({ error: 'Pokemon introuvable' })
    }

    const nom = req.body.nom
    const type = req.body.type

    if (!nom || !type) {
        return res.status(400).json({ error: 'Le nom et le type sont obligatoires' })
    }

    pokemon.nom = nom
    pokemon.type = type

    res.json(pokemon)
})

//route de teste qui provoque volontaiement une erreur 
app.get('/api/test-erreur', (req, res) => {
    throw new Error('Erreur volontaire pour le test')
} )

app.use((req, res, next ) => {
res.status(404).json({ message: "Ressource non trouvée" })

})
// gere toutes les erreurs survenues dans les routes
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ message: "Erreur interne du serveur" })
})

// Demarre le seveur 
app.listen(port, () => {
    console.log(`Serveur demarré sur le port http://localhost:${port}`)
})

 