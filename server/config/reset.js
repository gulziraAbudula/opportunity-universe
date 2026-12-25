import './dotenv.js'
import { pool } from './database.js'
import opportunityData from '../data/opportunities.js'

const createOpportunitiesTable = async () => {

    const createTableQuery = `
        DROP TABLE IF EXISTS opportunities;

        CREATE TABLE IF NOT EXISTS opportunities (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            program VARCHAR(255) NOT NULL,
            organization VARCHAR(255) NOT NULL,
            category VARCHAR(100) NOT NULL,
            location VARCHAR(255) NOT NULL,
            reward TEXT NOT NULL,
            image TEXT NOT NULL,
            description TEXT NOT NULL,
            eligibility TEXT NOT NULL,
            application_url TEXT NOT NULL
        );
    `

    await pool.query(createTableQuery)

    console.log(
        '🎉 Opportunities table created successfully'
    )
}

const seedOpportunitiesTable = async () => {

    await createOpportunitiesTable()

    for (const opportunity of opportunityData) {

        const insertQuery = `
            INSERT INTO opportunities (
                name,
                program,
                organization,
                category,
                location,
                reward,
                image,
                description,
                eligibility,
                application_url
            )
            VALUES (
                $1, $2, $3, $4, $5,
                $6, $7, $8, $9, $10
            )
        `

        const values = [
            opportunity.name,
            opportunity.program,
            opportunity.organization,
            opportunity.category,
            opportunity.location,
            opportunity.reward,
            opportunity.image,
            opportunity.description,
            opportunity.eligibility,
            opportunity.applicationUrl
        ]

        await pool.query(insertQuery, values)

        console.log(
            `✅ ${opportunity.name} added successfully`
        )
    }
}

const resetDatabase = async () => {
    try {
        await seedOpportunitiesTable()

        console.log('🎉 Database seeded successfully')
    } catch (error) {
        console.error('⚠️ Database reset failed:', error)
        process.exitCode = 1
    } finally {
        await pool.end()
    }
}

resetDatabase()