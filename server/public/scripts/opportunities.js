const renderOpportunities = async () => {

    const response = await fetch('/opportunities')
    const data = await response.json()

    const mainContent = document.getElementById('main-content')

    if (data && data.length > 0) {

        data.map(opportunity => {

            // Create the card
            const card = document.createElement('div')
            card.className = 'card'

            // Create the top container
            const topContainer = document.createElement('div')
            topContainer.className = 'top-container'

            // Set the background image
            topContainer.style.backgroundImage =
                `url("${opportunity.image}")`

            // Create the bottom container
            const bottomContainer = document.createElement('div')
            bottomContainer.className = 'bottom-container'

            // Mission number
            const mission = document.createElement('p')
            mission.className = 'mission-label'
            mission.textContent =
                `MISSION ${String(opportunity.id).padStart(3, '0')}`

            bottomContainer.appendChild(mission)

            // Mission name
            const name = document.createElement('h3')
            name.textContent = opportunity.name
            bottomContainer.appendChild(name)

            // Actual program name
            const program = document.createElement('p')
            program.textContent = opportunity.program
            bottomContainer.appendChild(program)

            // Organization
            const organization = document.createElement('p')
            organization.textContent = opportunity.organization
            bottomContainer.appendChild(organization)

            // Category
            const category = document.createElement('p')
            category.className = 'category'
            category.textContent = opportunity.category
            bottomContainer.appendChild(category)

            // Description
            const description = document.createElement('p')
            description.textContent = opportunity.description
            bottomContainer.appendChild(description)

            // Detail page link
            const link = document.createElement('a')
            link.textContent = 'Explore Mission →'
            link.href = `/opportunities/${opportunity.id}`
            link.setAttribute('role', 'button')

            bottomContainer.appendChild(link)

            // Assemble the card
            card.appendChild(topContainer)
            card.appendChild(bottomContainer)

            mainContent.appendChild(card)
        })
    }

    else {
        const message = document.createElement('h2')
        message.textContent = 'No Missions Available'
        mainContent.appendChild(message)
    }
}

const requestedURL = window.location.pathname

if (requestedURL !== '/') {
    window.location.href = '/404.html'
}
else {
    renderOpportunities()
}