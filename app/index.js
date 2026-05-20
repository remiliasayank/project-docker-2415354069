const express = require("express")
const mysql = require("mysql2")

const app = express()

app.use(express.json())

let db

function connectDatabase() {
    db = mysql.createConnection({
        host: "mysql",
        user: "root",
        password: "123456",
        database: "userdb",
        port: 3306
    })

    db.connect((err) => {
        if (err) {
            console.log("Database belum siap, retry 5 detik...")
            setTimeout(connectDatabase, 5000)
        } else {
            console.log("MySQL Connected")

            db.query(`
                CREATE TABLE IF NOT EXISTS users (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    name VARCHAR(255),
                    email VARCHAR(255)
                )
            `, (err) => {
                if (err) {
                    console.log("Gagal membuat table:", err)
                } else {
                    console.log("Table users ready")
                }
            })
        }
    })
}

connectDatabase()

app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) {
            return res.status(500).json(err)
        }

        res.json(result)
    })
})

app.post("/users", (req, res) => {
    const { name, email } = req.body

    db.query(
        "INSERT INTO users (name, email) VALUES (?, ?)",
        [name, email],
        (err, result) => {
            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "User berhasil ditambahkan",
                result
            })
        }
    )
})

app.put("/users/:id", (req, res) => {
    const { name, email } = req.body

    db.query(
        "UPDATE users SET name=?, email=? WHERE id=?",
        [name, email, req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "User berhasil diupdate",
                result
            })
        }
    )
})

app.delete("/users/:id", (req, res) => {
    db.query(
        "DELETE FROM users WHERE id=?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err)
            }

            res.json({
                message: "User berhasil dihapus",
                result
            })
        }
    )
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})