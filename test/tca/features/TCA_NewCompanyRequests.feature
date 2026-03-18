Feature: TCA New Company Requests

    As a Superuser I need to be able to create a new Company
    and assign Deals so that other applications can work downstream.

@smoke @company @deal
Scenario: Create a New Company with Deals
    Given I navigate to the TCA
    And I login to TCA with user "<Username>" and password "<Password>" 
    When I click on Requests Module
    Then I click on New Request Button
    And I enter a BPM Instance ID and click Next
    Then I click on Add Company and click Next
    And I expand the Add Company card
    Then I enter name for the Company
    And I select "<RelationshipManager>"{string}"" as the Relationship Manager
    And I toggle the "<ApplicationAccess>" access for the company
    Then I save my changes to the company
    And I expand the Add Company Deals section
    Then I select the "<DealKeys>" deals and click save
    And I click on Next to navigate to the Review page
    #Then I verify that the Request Info is correctly
    #And I verify that the new company is correct in the Review
    Then I submit the request
    #And I verify that the new request is in the Request table

Examples: {"type": "excel", "source": "test/tca/data/TCATestData.xlsx", "sheet": "Requests", "filter": "Username=cpuctotest01@americas.cshare.net"}