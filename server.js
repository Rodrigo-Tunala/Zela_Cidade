const express = require('express');

const { creatDb } = require('./database');

const cors = require('cors')

const app = express();



app.use(cors());

app.use(express.json());





app.get("/", (req, res) => {
    res.send(`
        <body>
            <h1>Hello World!</h1>
            <h2>Welcome to Zela Cidade API</h2>
            <p>Use the following endpoints to interact with the API: /incidents</p>
        </body>
        `);
});



app.get("/incidents", async (req, res) => {

    console.log('Received GET request for /incidents');
    // list all incidents
    const db = await creatDb();
    const allIncidents = await db.all('SELECT * FROM incidents');
    res.json(allIncidents); 
});


app.get("/incidents/:id", async (req, res) => {

    const { id } = req.params;
    const db = await creatDb();
    const specificIncidents = await db.get(`SELECT * FROM incidents WHERE id = ?`, [id]);
    res.json(specificIncidents);

});


app.post("/incidents", async (req, res) => {

    const {type_incident, location, description, priority, requetor_name, request_date, request_time} = req.body;

    const db = await creatDb();

    await db.run(`INSERT INTO incidents (type_incident, location, description, priority, requetor_name, request_date, request_time)
    VALUES (?, ?, ?, ?, ?, ?, ?)`, [type_incident, location, description, priority, requetor_name, request_date, request_time]
    );

    res.send(`Incident inserted: ${type_incident} at ${request_date} by ${requetor_name}`);
});

app.put("/incidents/:id", async (req, res) => {

    const { id } = req.params;

    const { priority, resolution_situation } = req.body;

    const db = await creatDb();

    await db.run(`
        UPDATE incidents SET 
        priority = ?, 
        resolution_situation = ? 
        WHERE id = ?`, 
        [priority, resolution_situation, id]);

    res.send(`Incident with id ${id} updated successfully!`);



});


app.delete("/incidents", async (req, res) => {

    const db = await creatDb();

    await db.run(`DELETE FROM incidents WHERE resolution_situation = 'Solucionado'`);

    res.send(`All solved incidents deleted!`);

});




const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    creatDb();
});