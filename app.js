const express = require('express');
const app = express();

app.use(express.json());

let assets = [];

// Add Asset
app.post('/assets', (req, res) => {
    const asset = req.body;
    assets.push(asset);
    res.send("Asset Added");
});

// View Assets
app.get('/assets', (req, res) => {
    res.json(assets);
});

// Delete Asset
app.delete('/assets/:id', (req, res) => {
    const id = req.params.id;
    assets = assets.filter(a => a.id != id);
    res.send("Asset Deleted");
});

app.listen(3000, () => console.log("Server running on port 3000"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});