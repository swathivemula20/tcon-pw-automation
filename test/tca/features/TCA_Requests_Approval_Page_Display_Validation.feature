Feature: TCA Requests Approval Page Display Validation

As a QA engineer
I want to verify the Request Approval Page Display

@smoke @TCA @Admin
Scenario Outline: Verify that the Request Approval Page is displayed as expected
Given I navigate to the TCA
And I login to TCA with CPU user "<Username>"
And I click on Requests Module
Then I validate the Request Page is displayed with correct elements
And I verify that the Requests Table has the correct headers
And I search for a request with the status of Needs Review
And I navigate to the TCA Requests Approval page
Then I validate the request information displayed on the approval page is correct

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "TrustConnect", "filter": "Role=Superuser"}
