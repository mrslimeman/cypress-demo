import { data, locators } from '../resource/resource.js'

describe('Demo', () => {
  it('tc_001_login_success', () => {
    cy.visit(locators.ultimateqa.url_orangehrm)
    cy.get(locators.login_page.input_user).type(data.user_org);
    cy.get(locators.login_page.input_pass).type(data.pass_org);
    cy.get(locators.login_page.btn_login).click()
    cy.url().should('include', locators.ultimateqa.url_dashboard_home)
    cy.contains('h6', 'Dashboard').should('be.visible');
    

    //admin portal
    cy.get(locators.admin_portal.menu_admin).click()
    cy.contains('h6', 'Admin').should('be.visible');
    cy.contains('h6', 'User Management').should('be.visible');
    cy.contains('h5', 'System Users').should('be.visible');
    })
  })



