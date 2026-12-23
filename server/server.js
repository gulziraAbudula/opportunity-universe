import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import opportunitiesRouter from './routes/opportunities.js'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Serve static files
app.use('/public', express.static(
    path.resolve(__dirname, 'public')
))

app.use('/scripts', express.static(
    path.resolve(__dirname, 'public/scripts')
))

app.use(express.static(
    path.resolve(__dirname, 'public')
))

// Opportunity routes
app.use('/opportunities', opportunitiesRouter)

// Homepage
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

// Start the server
const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
    console.log(`🚀 Server listening on http://localhost:${PORT}`)
})