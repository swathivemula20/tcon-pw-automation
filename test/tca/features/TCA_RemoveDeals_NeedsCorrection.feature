Feature: TCA Removing deals for a existing company Requests

 As a Superuser I need to be able to remove deals for an existing company and then send the request back for 
 corrections so that I can validate that the corrections flow is working as expected.
@TCA @ExistingCompany @remove @Deals @smoke
Scenario: Remove deals for a company and Send back for Corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Remove Company Deal Checkbox
    And I search for the company "QA Automation Company" and click Next
    And I remove a random deal in the Deals section and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the removed deals are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And  I verify that the Request Details of the remove deals needs correction are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

@TCA @existingCompany @remove @Deals @corrections @smoke
Scenario: Remove deals for a company, Send back for Corrections and Resubmit
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    And I remove a different deal in the Deals section and click save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the removed deals are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And  I verify that the Request Details of the remove deals needs correction are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}
