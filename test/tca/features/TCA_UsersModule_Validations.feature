Feature: TCA Users Validations 
  
  As a QA engineer
  I want to verify the Users Module is displayed correctly
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the Users page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I validate the Users Page is displayed with correct elements
    And I verify that the Users Table has the correct headers

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the User's Details page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I enter "ibm" in the search field and click on Search button
    And I look for "ibm" under the column "Username" in the Users Table and click on the link
    Then I verify the labels displayed in the User Details page

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the User's Authentication Profile page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I enter "ibm" in the search field and click on Search button
    And I look for "ibm" under the column "Username" in the Users Table and click on the link
    Then I click on the Authentication Profile link in the User Details page
    And I verify labels displayed on the Authentication Profile page

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the User's Deals page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I enter "ibm" in the search field and click on Search button
    And I look for "ibm" under the column "Username" in the Users Table and click on the link
    Then I click on the Deals tab link in the User Details page
    And I verify labels displayed on the User Deals page

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the User's Trust Accounts page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I enter "ibm" in the search field and click on Search button
    And I look for "ibm" under the column "Username" in the Users Table and click on the link
    Then I click on the Trust Accounts tab link in the User Details page
    And I verify labels displayed on the User Trust Accounts page

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the User's Requests page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I enter "ibm" in the search field and click on Search button
    And I look for "ibm" under the column "Username" in the Users Table and click on the link
    Then I click on the Requests tab link in the User Details page
    And I verify labels displayed on the User Requests page

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
  
  @smoke @TCA @Admin
  Scenario Outline: Verify that the User's Relationship Managers page is displayed as expected
    Given I navigate to the TCA
    When I login to TCA with CPU user "<Username>" 
    And I click on Users Module
    Then I enter "ibm" in the search field and click on Search button
    And I look for "ibm" under the column "Username" in the Users Table and click on the link
    Then I click on the Relationship Managers tab link in the User Details page
    And I verify labels displayed on the User Relationship Managers page

  Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}