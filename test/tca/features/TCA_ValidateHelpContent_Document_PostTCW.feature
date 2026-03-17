Feature: TCA Admin Help Content Display Validations
  
  As a QA engineer
  I want to validate that the help content added in TCA Admin module is displayed in TCW post authentication and also validate the delete functionality of the help content in TCA Admin module and its reflection in TCW post authentication
  
  @smoke @TCA @AddAdminHelpContent
  Scenario: Verify that a user can add help content to all modules successfully and verify the Document added in the help content is displayed in TCW PostAuthentication
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    Then User navigates to admin help content tab and click on Add help content
    And User adds help content for "<Category>", "Document" and Authentication Type
    And User enters Content Title and Description in Add Help content screen for Document type
    And User clicks on save button to save the added help content
    And Validate the Help Content Title and Description in Help Content tab
    Given I navigate to the TCW
    When I click on the Login button
    Then I login with user "<TCWUsername>" and password "<TCWPassword>"
    And I click on the Help Button in TCW
    And Validate the Help Content Title and Description in Trustconnect
    And click on the Logout Button in TCW
    
Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}

  @TCA @DeleteAdminHelpContent 
  Scenario: Deleting the document in the Help Content in TCA and Validate the Document is not displayed in TCW Post Authentication
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    And click on Help Content Tab
    And User update Help Content status
    And User Delete Help Content status
    Given I navigate to the TCW
    When I click on the Login button
    Then I login with user "<TCWUsername>" and password "<TCWPassword>"
    And I click on the Help Button in TCW
    And Validate the Help Content Title and Description hide in Trustconnect
    And click on the Logout Button in TCW
   
   Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}