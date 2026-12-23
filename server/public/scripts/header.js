const header = document.querySelector('header')

// Create the header container
const headerContainer = document.createElement('div')
headerContainer.className = 'header-container'

// Create the left section
const headerLeft = document.createElement('div')
headerLeft.className = 'header-left'

// Create the logo
const logo = document.createElement('img')
logo.src = '/images/logo.png'
logo.alt = 'OpportunityHub logo'

// Create the title
const title = document.createElement('h1')
title.textContent = 'OpportunityHub'

// Append logo and title
headerLeft.appendChild(logo)
headerLeft.appendChild(title)

// Create the right section
const headerRight = document.createElement('div')
headerRight.className = 'header-right'

// Create the home button
const headerButton = document.createElement('button')
headerButton.textContent = 'Mission Control'

headerButton.addEventListener('click', function handleClick(event) {
    window.location = '/'
})

// Append the button
headerRight.appendChild(headerButton)

// Assemble the header
headerContainer.appendChild(headerLeft)
headerContainer.appendChild(headerRight)

header.appendChild(headerContainer)