Feature: TCA - Modify Company Request modify the company details and then send for needs correction request

     As a Superuser I need to be able to Modify an existing Company request with changes to the company details and then send for needs correction request
     and also validate that the changes are reflected in the request details and summary page.

    As a Superuser I need to be able to Modify an existing Company request with changes to the company details and then send for approval
    and also validate that the changes are reflected in the request details and summary page.
@TCA @ModifyCompany @create @needsCorrection
Scenario: Create a Modify Company request and modify the company details then send back for corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Modify Company
    And I search for the company "QA Automation Company" and click Next
    Then I change the details for the company and click on save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the Modify company created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the Modify company created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

@TCA @ModifyCompany @needsCorrection @Approve
Scenario: Create a Modify Company request and modify the company details then approve the request
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    Then I modify the details for the Modify company and click on save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the Modify company created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the Modify company created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request and validate the request table shows the correct status
    Then I click on Companies Module 
    And I search for the company created in the search bar
    And I verify that the company is displayed in "Active" status
    And I click on Company code to navigate to the company details page
    Then I verify that the company Application Access  Status details are displayed correctly as "Active" 
    And I verify that the company Application Access created date are displayed correctly
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}
