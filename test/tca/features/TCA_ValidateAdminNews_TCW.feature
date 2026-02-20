Feature: TCA AdminNews Display Validations
  
  As a QA engineer
  I want to verify the Admin News Display Validations works correctly in TCW 
  
  @smoke @TCA @AdminNews
  Scenario Outline: Verify that a user can login successfully to TCA
    Given I navigate to the TCA
    Then I login to TCA with user "<Username>" and password "<Password>" 
    And click on Admin Module
    Then User navigates to admin news tab and click on Add news
    And User enters News Headline and Description in Add News screen
    And User adds news for <"Application Access">
    And User clicks on save button to save the added news
    And Validate the News Headline and Description in News tab
   # And User clicks on Logout Link
    Given I navigate to the TCW
    When I click on the Login button
    Then I login with user "<tcusername>" and password "<tcpassword>"
    And Validate the News Headline and Description in Trustconnect Application
    

 Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}

 @TCA @AdminNews
Scenario Outline: Admin Tab_Add News_In_Active 
   Given The TCA application is launched
   Given User inputs "<userName>", "<passWord>" and clicks on Login button
   And User update News status
   And User Delete News status
   And User clicks on Logout Link
   Given I navigate to the TCW
    When I click on the Login button
    Then I login with user "<tcusername>" and password "<tcpassword>"
   And Validate the News Headline and Description hide in Trustconnect Application

   Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}