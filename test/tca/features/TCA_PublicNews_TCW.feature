Feature: TCA AdminNews Display Validations
  
  As a QA engineer
  I want to verify the Admin News for Public PreLogin Display Validations works correctly in TCW 
  
  @smoke @TCA @AdminNews @PublicPreLogin
  Scenario Outline: Verify that a user can login successfully to TCA
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    Then User navigates to admin news tab and click on Add news
    And User enters News Headline and Description in Add News screen
    And User adds news for "Public (Pre-login)"
    And User clicks on save button to save the added news
    And Validate the News Headline and Description in News tab
   # And User clicks on Logout Link
    Given I navigate to the TCW
    And Validate the Public PreLogin news

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}

@TCA @AdminNews @DeleteNews
Scenario Outline: Admin Tab_Add News_In_Active 
   Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
   And User update News status
   And User Delete News status
   Given I navigate to the TCW
   And Validate the Public PreLogin news hide in Trustconnect
   
   Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}