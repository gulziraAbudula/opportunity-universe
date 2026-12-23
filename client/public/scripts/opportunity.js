const renderOpportunity = async () => {

    // Extract the ID from the URL
    const requestedID = Number(
        window.location.pathname.split('/').filter(Boolean).pop()
    )

    // Retrieve opportunity data
    const response = await fetch('/opportunities')
    const data = await response.json()

    const opportunityContent =
        document.getElementById('opportunity-content')

    let opportunity

    // Find the matching opportunity
    if (data) {
        opportunity = data.find(
            opportunity => opportunity.id === requestedID
        )
    }

    if (opportunity) {

        document.getElementById('image').src =
            opportunity.image

        document.getElementById('image').alt =
            opportunity.name

        document.getElementById('mission-id').textContent =
            `MISSION ${String(opportunity.id).padStart(3, '0')}`

        document.getElementById('name').textContent =
            opportunity.name

        document.getElementById('program').textContent =
            opportunity.program

        document.getElementById('organization').textContent =
            opportunity.organization

        document.getElementById('description').textContent =
            opportunity.description

        document.getElementById('category').textContent =
            opportunity.category

        document.getElementById('location').textContent =
            opportunity.location

        document.getElementById('reward').textContent =
            opportunity.reward

        document.getElementById('eligibility').textContent =
            opportunity.eligibility

        document.getElementById('applicationUrl').href =
            opportunity.applicationUrl

        document.title =
            `${opportunity.name} | OpportunityHub`
    }

    else {
        opportunityContent.innerHTML =
            '<h2>No Missions Available</h2>'
    }
}

renderOpportunity()