import { landingPage } from "../support/selectors/landingPage"
import { repertoireManagement } from "../support/selectors/repertoireManagement"

describe('Spanish Point Technical Test', () => {
  it('Navigate through MatchingEngine.com', () => {
    cy.visit('https://www.matchingengine.com')

    // Check if the menu is visible, if not click the burger menu
    // Header menu is responsive and changes to burger menu on smaller viewports
    cy.get(landingPage.menu).then($menu => {
      if ($menu.is(':visible')){
        cy.get(landingPage.menu).click()
      } else {
        cy.contains('a', 'Modules').realHover()
      }
    })
    
    //  This is failing at times when viewport is fullscreen, would need more time to investigate this
    cy.contains('a', 'Repertoire Management Module').click()

    cy.contains('h2', 'Additional Features').scrollIntoView()

    cy.contains('span', 'Products Supported').click()

    cy.get(repertoireManagement.productsSupported).should('contain', 'Cue Sheet / AV Work​').should('contain', 'Recording').should('contain', 'Bundle​').should('contain', 'Advertisement')
  })
})