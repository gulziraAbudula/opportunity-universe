import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

import OpportunitiesController
    from '../controllers/opportunities.js'

import { pool } from '../config/database.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const router = express.Router()

// Retrieve all opportunities from PostgreSQL

router.get(
    '/',
    OpportunitiesController.getOpportunities
)

// Serve an individual opportunity page

router.get('/:opportunityId', async (req, res) => {

    const requestedID = Number(
        req.params.opportunityId
    )

    if (
        !Number.isInteger(requestedID) ||
        requestedID <= 0 ||
        requestedID > 2147483647
    ) {
        return res.status(404).sendFile(
            path.resolve(__dirname, '../public/404.html')
        )
    }

    try {

        const results = await pool.query(
            'SELECT id FROM opportunities WHERE id = $1',
            [requestedID]
        )

        if (results.rows.length > 0) {

            res.status(200).sendFile(
                path.resolve(
                    __dirname,
                    '../public/opportunity.html'
                )
            )

        } else {

            res.status(404).sendFile(
                path.resolve(
                    __dirname,
                    '../public/404.html'
                )
            )
        }

    } catch (error) {

        console.error(error)

        res.status(500).json({
            error: 'Unable to retrieve opportunity'
        })
    }
})

export default router