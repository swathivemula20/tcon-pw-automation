Feature: TCA Admin Help Content Create Post Authentication Content
  
  As a QA engineer
  I want to verify the Admin Help Content Display Validations works correctly in TCW 
  
  @smoke @TCA @AddAdminHelpContent
  Scenario: Verify that a user can add help content with a Document to all modules successfully and verify the help content is displayed in TCW Post Authentication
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
    

 Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}

  @TCA @DeleteAdminHelpContent 
  Scenario: Deleting the Help Content in TCA and Validate the Help Content with a Document is not displayed in TCW Post Authentication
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
   
   Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}