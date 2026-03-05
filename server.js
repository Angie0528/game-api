const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json())

let games = [
    { id: 1, title: "Zelda: Echoes of Wisdom", platform: "Switch" },
    { id: 2, title: "Elden Ring", platform: "PC" }
];

app.get('/games', (req, res)=>{
    res.status(200).send(games);
});  

app.post('/games', (req, res)=>{
    const newGame = {
        id: games.length + 1,
        title: req.body.title,
        platform: req.body.platform
    };
    games.push(newGame);
    res.status(201).json(newGame);
});

app.put('/games/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    const game = games.findIndex(g => g.id === id);

    if(game !== -1){
        games[game].title = req.body.title || games[game].title;
        games[game].platform = req.body.platform || games[game].platform;
        res.json(games[game]);
    } else{
        res.status(404).send("Game not found");
    }
});

app.delete('/games/:id', (req, res)=>{
    const id = parseInt(req.params.id);
    games = games.filter(g => g.id !== id);
    res.status(204).send();
});

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});