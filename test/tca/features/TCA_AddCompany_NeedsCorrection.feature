Feature: TCA New Company Requests

    As a Superuser I need to be able to create a new Companyand add APPLICATION_ACCESS, assign Deals 
    and then send the request back for corrections so that I can validate that the corrections flow is working as expected.

@TCA @company @deal @create
Scenario: Create a New Company with Deals and Send back for Corrections
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Add Company and click Next
    And I expand the Add Company card
    Then I enter name for the Company
    And I select "<RelationshipManager>" as the Relationship Manager
    And I toggle the "<ApplicationAccess>" access for the company
    Then I save my changes to the company
    And I expand the Add Company Deals section
    Then I select the "<DealKey>" deals and click save
    And I click on Next to navigate to the Review page
    And I verify that the Request Details of the new company created are displayed correctly on the Review
    Then I submit the request
    Then I click on Companies Module 
    And I search for the company created in the search bar
    And I verify that the company is displayed in "In Progress" status
    And I click on Company code to navigate to the company details page
    And I validate that the company Application Access details are displayed correctly
    Then I verify that the company Application Access  Status details are displayed correctly as "In Progress" 
    And I click on Deals Tab 
    Then I verify that the deals are displayed in "In Progress" status
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the new company created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I send the request back for corrections
    And I log out of Trust Connect Admin


Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}

@TCA @company @deal @create @corrections
Scenario: Create a New Company with Deals, Send back for Corrections and Resubmit
    Given I navigate to the TCA
    And I login to TCA with CPU user "<Username>"
    When I click on Requests Module
    Then I search for the request created in the previous scenario in the table for edits and click on it
    And I change the Relationship Manager to "GRACE" and click on save
    Then I expand the Add Company Deals section
    And I select the "55317" deals and click save
    Then I click on Next to navigate to the Review page
    And I verify that the Request Details of the new company created are displayed correctly on the Review
    Then I submit the request
    And I log out of Trust Connect Admin  
    When I navigate to the TCA
    And I login to TCA with CPU user "<OpUsername>"
    Then I click on Requests Module
    And I look for the last request created in the table for review and click on it
    And I verify that the Request Details of the new company created are displayed correctly on the summary
    Then I click on the Update Status button for the request
    And I approve the request
    And I log out of Trust Connect Admin

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cputest14@americas.cshare.net"}
