Feature: Cart Empty Response Validation

@cart
Scenario: Validate empty cart UI when API returns empty response
  Given I navigate to the home page for cart testing
  And I mock the cart API to always return empty response
  When I navigate to the cart page
  Then I should see the empty cart message
  And the cart should display zero items
