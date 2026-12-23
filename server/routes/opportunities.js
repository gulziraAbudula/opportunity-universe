import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import opportunityData from '../data/opportunities.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// Retrieve all opportunities
router.get('/', (req, res) => {
    res.status(200).json(opportunityData)
})

// Retrieve an individual opportunity page
router.get('/:opportunityId', (req, res) => {

    const requestedID = Number(req.params.opportunityId)

    const opportunity = opportunityData.find(
        opportunity => opportunity.id === requestedID
    )

    if (opportunity) {
        res.status(200).sendFile(
            path.resolve(__dirname, '../public/opportunity.html')
        )
    }

    else {
        res.status(404).sendFile(
            path.resolve(__dirname, '../public/404.html')
        )
    }
})

export default router