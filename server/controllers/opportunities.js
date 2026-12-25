import { pool } from '../config/database.js'

const getOpportunities = async (req, res) => {

    try {

        const results = await pool.query(`
            SELECT
                id,
                name,
                program,
                organization,
                category,
                location,
                reward,
                image,
                description,
                eligibility,
                application_url AS "applicationUrl"
            FROM opportunities
            ORDER BY id ASC
        `)

        res.status(200).json(results.rows)

    } catch (error) {

        console.error(error)

        res.status(500).json({
            error: 'Unable to retrieve opportunities'
        })
    }
}

export default {
    getOpportunities
}