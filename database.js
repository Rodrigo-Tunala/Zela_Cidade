const sqlite3 = require('sqlite3')

const { open } = require('sqlite')

const creatDb = async () => {

    const db = await open({
        filename: './database.db',
        driver: sqlite3.Database
    })

    await db.exec(`
        CREATE TABLE IF NOT EXISTS incidents (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            type_incident TEXT,
            location TEXT,
            description TEXT,
            priority TEXT,
            requetor_name TEXT,
            request_date TEXT,
            resolution_situation TEXT DEFAULT 'Pendente',
            request_time TEXT
        )

        `)

    console.log('Database created successfully!')

    const checking = await db.get(`SELECT * FROM incidents`)
    

    if (!checking) {

        await db.exec(`
            INSERT INTO incidents (type_incident, location, description, priority, requetor_name, request_date, request_time)
            VALUES (
            "Iluminação",
            "Rua A, Bairro B",
            "Lâmpada queimada",
            "Média",
            "João Silva",
            "13/03/2026",
            "10:00"
            ),
            (
            "Pavimentação",
            "Avenida C, Bairro D",
            "Calçada em mau estado",
            "Alta",
            "Maria Oliveira",
            "14/03/2026",
            "14:30"
            ),
            (
            "Iluminação", 
            "Rua das Flores, 123, Bairro das Margaridas", 
            "Poste queimado há dias", 
            "Média", 
            "Ana Clara", 
            "16/03/2026", 
            "10:30"
            ),
            (
            "Falta de energia", 
            "Hospital JP2", 
            "Local na escuridão", 
            "Alta", 
            "Antonio Perna Quebrada", 
            " 16/03/2026", 
            "22:15"
            ),
            (
            "Vazamento de água", 
            "Rua das Camélias, 52", 
            "Vazamento de água constante próximo ao bueiro.", 
            "Média", 
            "Julia Martins", 
            "2026-03-16", 
            "10:00"
            ),
            (
            "Pavimentação", 
            "Avenida C, Bairro D",
            "Calçada em mau estado", 
            "Alta", 
            "Maria Oliveira",
            "14/03/2026", 
            "14:30"
            ),
            (
            "Falta de água", 
            "Rua T, 146, Jardim Imbarie", 
            "Moradores sem água", 
            "Média", 
            "Dona Fofoca", 
            " 16/03/2026", 
            "10:00"
            )

            `)
        }else {
            console.log('Data already exists in the database.') 
        } 


        
        
    // const priorityhigh = await db.all(`SELECT * FROM incidents WHERE priority = 'Alta'`)
    
    // // console.log('Incidents with High Priority:')
    // // console.log(priorityhigh)
    // // console.log('-----------------------------')
        
    // await db.run(`  UPDATE incidents 
    //     SET resolution_situation = 'Resolvido' 
    //     WHERE type_incident = 'Iluminação'`)
        
    
    // await db.run(`DELETE FROM incidents WHERE resolution_situation = 'Resolvido'`)
            
            
    // const allIncidents = await db.all('SELECT * FROM incidents')

    
    // // console.log(allIncidents)
    
    return db;
}

module.exports = { creatDb };