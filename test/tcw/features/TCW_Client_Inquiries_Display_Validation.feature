Feature: TCW_Client Inquiries Display Validation Feature
  
As a QA engineer
I want to verify the TCW_Client Inquiries Display Validation is loaded as expected
So that users can view all the expected options and data on the page

@smoke @displayvalidation @tcw
Scenario Outline: Verify that Client Inquires is displayed as expected for TCW
Given I navigate to the TCW
And I click on the OK button
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
And Trust Connect title is visible on the page
And Purple Submit Inquiry button is visible
And Copyright text "©2026 Computershare Limited. All rights reserved." is displayed at the bottom
And Privacy Policy link is displayed in the footer
And Terms and Conditions link is displayed in the footer

# --- TABLE PRESENCE ---
@smoke @displayvalidation @tcw
Scenario Outline: Verifying the table does exist
Given I navigate to the TCW
And I click on the OK button
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
Then the Client Inquiries table should be present
And the table should contain a header row
And the table should contain at least 1 data column


  # --- HEADERS (order + presence) ---
  @headers
  Scenario Outline: Table headers are displayed in the correct order
  Given I navigate to the TCW
And I click on the OK button
When I click on the Login button
Then I login with user "<Username>" and password "<Password>"
And I click on the Link Submit or View Inquiries
    When I read the table headers
    Then the table headers should match in order:
      | Inquiry ID     |
      | Inquiry Topic  |
      | Deal |
      | Status         |
      | Last Activity  |


 # --- PAGINATION (existence + minimal behavior) ---
# ---  @pagination
# ---  Scenario Outline: Pagination controls are displayed
# ---  Given I navigate to the TCW
#And I click on the OK button
#When I click on the Login button
#Then I login with user "<Username>" and password "<Password>"
#And I click on the Link Submit or View Inquiries
 #   Then the pagination section should be visible
    # And the "Previous" and "Next" buttons should be visible
 


Examples: {"type": "excel", "source": "test/tcw/data/TCWTestData.xlsx", "sheet": "Credentials Testing", "filter":"Username=tccmma09"}