Feature: TCA Admin Help Content Link Validation
  
  As a QA engineer
  I want to verify the Admin Help Content Display Validations works correctly For Link Type in TCW 
  
  @smoke @TCA @AddAdminHelpContent
  Scenario: Adding the Help Content in TCA and Validate the Help Content with a Link is displayed in TCW Pre Login
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    Then User navigates to admin help content tab and click on Add help content
    And User adds help content for "<Category>", "Link"
    And User enters Content Title and Description in Add Help content screen for Link type
    And User clicks on save button to save the added help content
    And Validate the Help Content Title and Description in Help Content tab
    Given I navigate to the TCW
    And I click on the TCW Help button pre login
    When the Help page should load successfully
    And Validate the Help Content Title and Description in Trustconnect for Pre Login
   
    

 Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}

  @TCA @DeleteAdminHelpContent 
  Scenario: Deleting the Help Content in TCA and Validate the Help Content with a Link is not displayed in TCW Pre Login
     Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>"
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    And click on Help Content Tab
    And User update Help Content status
    And User Delete Help Content status
    Given I navigate to the TCW
    And I click on the TCW Help button pre login
    And Validate the Help Content Title and Description hide in Trustconnect for Pre Login
   
   Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}