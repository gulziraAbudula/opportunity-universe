import express from 'express'
import './config/dotenv.js'

import path from 'path'
import { fileURLToPath } from 'url'

import opportunitiesRouter
    from './routes/opportunities.js'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Serve static frontend files

app.use(
    express.static(
        path.resolve(__dirname, 'public')
    )
)

// Register opportunity routes

app.use('/opportunities', opportunitiesRouter)

// Serve homepage

app.get('/', (req, res) => {

    res.status(200).sendFile(
        path.resolve(__dirname, 'public/index.html')
    )
})

// Handle unmatched routes

app.use((req, res) => {

    res.status(404).sendFile(
        path.resolve(__dirname, 'public/404.html')
    )
})

// Start server

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    )
})