import { simple_page, ultimateqa, web_common } from '../locator/locator_ultimateqa.js'

const data = require('../fixtures/ultimateqa_data.js');

describe('Demo', () => {
  it('welcome ultimate qa', () => {
    cy.visit('https://ultimateqa.com/automation/')
    cy.get(ultimateqa.welcome_automate).should('contain', data.welcome_msg )
    cy.get(ultimateqa.li_item)
    .should('have.length', 7)       // ต้องมีครบ 7 ตัว
    .each(($el) => {
      cy.wrap($el).should('be.visible') // ตรวจว่าแต่ละตัว visible
    })
  })
})

// describe('Demo interact to element', () => {
//   it('welcome ultimate qa', () => {
//     cy.visit('https://ultimateqa.com/automation/')
//     cy.get(ultimateqa.welcome_automate).should('contain', data.welcome_msg )
//     cy.get(ultimateqa.li_item).should('be.visible').and('contain', data.li_1)
//     cy.get(ultimateqa.li_item_a).first().click()
//     cy.get(ultimateqa.header_big_page).should('be.visible').and('contain', data.demo_element_page)
//     cy.go('back')
//   })
// })

describe('Demo interact to element', () => {
  it('welcome ultimate qa', () => {
    cy.visit(ultimateqa.url_ulti_qa)
    cy.get(ultimateqa.welcome_automate).should('contain', data.welcome_msg )
    cy.get(ultimateqa.li_item).should('be.visible').and('contain', data.li_7)
    cy.get(ultimateqa.li_item_a).eq(6).click()
    cy.get(ultimateqa.header_simple_page).should('be.visible').and('contain', data.demo_element_simple_page)
    cy.get(simple_page.btn_id_button).should('be.visible').click()
    cy.get(web_common.msg_success).should('contain', data.txt_button_success)
    cy.go('back')

    cy.xpath(simple_page.link_txt_simple).should('be.visible').click()
    cy.get(web_common.msg_success).should('contain', data.txt_link_success)
    cy.go('back')

    let radio_1 = cy.get('input[name="gender"]').eq(0).check()
    cy.log(radio_1)
    let radio_2 = cy.get('input[name="gender"]').eq(1).check()
    cy.log(radio_2)
    let radio_3 = cy.get('input[name="gender"]').eq(2).check()
    cy.log(radio_3)

  })
})