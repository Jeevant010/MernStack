const express = require('express');
const app = express();

// Route 1: The Old Way (Rendering HTML)
app.get('/old-website', (req, res) => {
    
    res.send(`
        <div style="background: black; color: lime; padding: 20px;">
            <h1>Welcome to the IIIT Surat!</h1>
            <p>This is heavy HTML rendered by the server.</p>
        </div>
    `);
});

// Route 2: The Modern Way (Rendering JSON)
app.get('/api/data', (req, res) => {
    res.json({
        event: "IIIT Surat",
        message: "This is raw data ready for React to use.",
        isAwesome: true
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));