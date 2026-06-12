Feature: TCA Removing deals for a existing company Requests and Approve/Cancel the request

 As a Superuser I need to be able to remove deals for an existing company and then approve/cancel the request 
 so that I can validate that the approval and cancellation flow is working as expected.
@TCA @ExistingCompany @remove @Deals @smoke @approve
Scenario: Remove deals for a company and approve the request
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
    And I approve the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

@TCA @ExistingCompany @remove @Deals @smoke @cancel
Scenario: Remove deals for a company and cancel the request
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
    And I cancel the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

