Feature: Shopping

Scenario: select correct product by temperature
  Given user is on the home page
  When user reads temperature and selects correct product
  Then user should see correct product page