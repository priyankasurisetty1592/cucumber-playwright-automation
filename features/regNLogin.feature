Feature: Registration and login validations

Scenario Outline: Successful registration with valid details
Given I am on the home page
When I click on the "Signup / Login"
And I enter "<Name>" as name and "<Email>" as email
And I click on "Signup"
    And I fill in the account information with:
      | Title         | Mrs.            |
      | Password      | P@ssword123     |
      | DOB           | 15 March 1995   |
      | Newsletter    | Yes             |
      | Special offers| No              |
    And I fill in the address details with:
      | First Name   | Priya             |
      | Last Name    | Test              |
      | Company      | Automation Ltd    |
      | Address      | 123 Baker Street  |
      | Country      | India             |
      | State        | Karnataka         |
      | City         | Bangalore         |
      | Zipcode      | 560001            |
      | Mobile Number| 9876543210        |
    And I click "Create Account"
    Then I should see "Account Created!" message
    And I should be logged in as "Priya Test"

Examples:
  | Name           | Email                      |
  | Priyanka12345  | priya.test1235@gmail.com   |
  | JohnDoe567     | john.doe789@gmail.com      |
  | SarahSmith8904 | sarah.smith4564@gmail.com  |

# Scenario: Registration fails with already registered email
# Given I am on the home page
# When I click on the "Signup / Login"
# And I enter "Priyanka12345" as name and "priya.test123@gmail.com" as email
# And I click on "Signup"
# Then I should see "Email Address already exist!" message


# Scenario: Login with invalid email 
# Given I am on the home page
# When I click on the "Signup / Login"
# And I enter "priyanka12345@gmail.com" as email and "priya.test123@gmail.com" as password
# And I click on "login"
# Then I should see "Your email or password is incorrect!" message


# Scenario: Login with invalid password
# Given I am on the home page
# When I click on the "Signup / Login"
# And I enter "priyanka12345@gmail.com" as email and "priya.test123@gmail.com" as password
# And I click on "login"
# Then I should see "Your email or password is incorrect!" message


