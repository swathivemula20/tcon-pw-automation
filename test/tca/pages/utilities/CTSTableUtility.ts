import { CSBasePage, CSPage, CSGetElement } from '@computershare.cct/cs-playwright-test-framework/core';
import { CSWebElement } from '@computershare.cct/cs-playwright-test-framework/element';
import { CSReporter } from '@computershare.cct/cs-playwright-test-framework/reporting';
import { expect, type Locator } from '@playwright/test';

@CSPage('tca-table-utility')
export class CTSTableUtility extends CSBasePage {

    @CSGetElement({
        css: ".ctsjv-table__header",
        description: "Table Header Cell",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableHeaderCell!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-table__sortable-header-button",
        description: "Table Header Sort Button",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000
    })
    private readonly tableHeaderSortButton!: CSWebElement;
    
    @CSGetElement({
        role: "button",
        css: ".ctsjv-paginator__nav-next-button:visible",
        description: "Table Next page Button",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        scroll: true,
        selfHeal: true
    })
    private readonly tableNextPageButton!: CSWebElement;
    
    @CSGetElement({
        role: "button",
        css: ".ctsjv-paginator__nav-prev-button:visible",
        description: "Table Previous page Button",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        scroll: true,
        selfHeal: true
    })
    private readonly tablePreviousPageButton!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-paginator__trigger-control:visible",
        description: "Table Items Displayed Dropdown",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly tableItemsDisplayedDropdown!: CSWebElement;

    @CSGetElement({
        css: ".ctsjv-paginator__trigger-current-items:visible",
        description: "Current Items in table label",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        scroll: true,
        selfHeal: true
    })
    public readonly tableCurrentItemsDisplayedlabel!:CSWebElement;

    @CSGetElement({
        css: ".ctsjv-paginator__trigger-total-items:visible",
        description: "Max Items in table label",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        scroll: true,
        selfHeal: true
    })
    public readonly tableMaxItemsDisplayedlabel!:CSWebElement;
    
    @CSGetElement({
        xpath: "//div[@class='main-body'][text()='Loading...']",
        description: "Table Loading Indicator",
        waitForVisible: true,
        timeout: Number(process.env.EXPECT_TIMEOUT) || 10000,
        scroll: true,
        selfHeal: true
    })
    private readonly tableLoadingIndicator!: CSWebElement;
    
    @CSGetElement({
        css: ".ctsjv-table__selectable-selectall button[id*='MenuButton']",
        description: "Table Select All Checkbox",
        waitForClickable: true,
        timeout: Number(process.env.ACTION_TIMEOUT) || 10000,
        selfHeal: true
    })
    private readonly selectAllCheckbox!: CSWebElement;
    
    // Locator strings
    private readonly tableRow: string = ".ctsjv-table__row";
    private readonly tableRowCell: string = ".ctsjv-table__cell";
    private readonly tableCheckbox: string = ".ctsjv-checkbox";
    private readonly clickObject: string = "a, button"; // TODO: Look into how to do split selectors in playwright when referencing child nodes
    private readonly tablePaginationDisplayOptions: string = "//ul[@class='ctsjv-paginator__items-list']//li";
    private readonly tableRoot: string = ".ctsjv-table";
    private readonly tableEmptyWarning: string = ".ctsjv-table__empty-data-message-content";


    private baseWebElementRoot: any; // This will be set to the root of the table if provided in the constructor, otherwise it will default to the page root

    /**
     * Optional constructor allows injecting a base `playwright locator` root at runtime. If not provided, the utility will default to using the entire page as the root for element lookups.
     * @param baseWebElementRoot An optional `locator` to scope element lookups
     */
    constructor(baseWebElementRoot?: CSWebElement) {
        super();
        if (baseWebElementRoot) {
            this.baseWebElementRoot = baseWebElementRoot;
        } else {
            this.baseWebElementRoot = this.page.locator(this.tableRoot).filter({visible: true});
        }
    }

    protected initializeElements(): void {
        CSReporter.debug('CTS Table elements initialized');
    }

    /**
     * Checks that the CTS Table is ready for interaction
     * @returns True if the table was ready for interactions
     */
    public async waitForPageReady(){
        CSReporter.debug("Waiting for the table to be ready for interactions. Checking for rows under the root: " + this.baseWebElementRoot);
        const emptyElement = this.baseWebElementRoot.locator(this.tableEmptyWarning);
        const element = this.baseWebElementRoot.locator(this.tableRow);
        const emptyStateTimeout = Number(process.env.ACTION_TIMEOUT) || 10000;
        const rowTimeout = Number(process.env.ACTION_TIMEOUT) || 10000;

        try {
            await emptyElement.waitFor({ state: 'visible', timeout: emptyStateTimeout });
            return;
        } catch (error) {
            CSReporter.info("Error occurred while waiting for the table to be ready for interactions. This could be because the empty table warning was not found, which means the table might not be empty. Error details: " + error);
        }
        let i = 0;
        do {
            await element.first().waitFor({ state: 'visible', timeout: rowTimeout });
            await element.first().scrollIntoViewIfNeeded();
            await this.waitOneSecond();
            i++;
        } while (i < (Number(process.env.MAX_RETRIES) || 3) && (await element.count()) === 0); // Retry if no rows are found
    }

    public async getAllRowData(): Promise<string[][]> {
        const allRowData: string[][] = [];  
        
        while(!(await this.tableMaxItemsDisplayedlabel.innerText()).includes(allRowData.length.toString())){
            
            const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
            for (const row of rows) {
                await row.scrollIntoViewIfNeeded();
                const cells = await row.locator(this.tableRowCell).all();
                const rowData = [];
                for (const cell of cells) {
                    const text = await cell.innerText();
                    rowData.push(text.trim());
                }
                allRowData.push(rowData);
            }
            await this.clickNextPage();
        }// Should loop until the current items displayed is equal to the max items displayed, which means we are on the last page of the table
        return allRowData;
    }

    /**
     * Finds the first table row whose cell under the given header contains the requested value.
     * @param headerName The header name used to identify which column to inspect.
     * @param cellValue The text fragment to match within the target column.
     * @returns The matching row locator so callers can perform row-scoped actions or read row-scoped data.
     */
    private async findMatchingRow(headerName: string, cellValue: string): Promise<Locator> {
        const headerIndex = await this.isColumnNameInHeader(headerName);
        if (headerIndex === -1) {
            throw new Error("Could not find the header with the name: " + headerName);
        }

        await this.baseWebElementRoot.locator(this.tableRow).first().waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        let rowsProcessed = 0;
        CSReporter.debug(`Looking for ${cellValue} under the ${headerIndex} column...`);

        while(!(await this.tableMaxItemsDisplayedlabel.innerText()).includes(` ${rowsProcessed} `)){ // Should loop until the current items displayed is equal to the max items displayed, which means we are on the last page of the table
            
            const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
            for (const row of rows) {
                CSReporter.info(`Going through row '${await row.innerText()}'`);
                await row.scrollIntoViewIfNeeded();
                const cells = await row.locator(this.tableRowCell).all();
                if (cells.length > headerIndex) {
                    const cellText = await cells[headerIndex].innerText();
                    if (cellText.trim().includes(cellValue.trim())) {
                        return row;
                    }
                }
                rowsProcessed++;
            }
            await this.clickNextPage();
        }

        throw new Error(`Could not find the cell with the value: ${cellValue} in the column with header name: ${headerName}`);
    }

    /**
     * Identifies if a column name is present in the table header and returns the column number it is in
     * @param columnName The name of the column to look for
     * @returns The column number it is on the table
     */
    public async isColumnNameInHeader(columnName: string): Promise<number> {
        await this.tableHeaderCell.first().waitForVisible();
        const headerLocator = (await this.tableHeaderCell.getLocatorInfo()).selectorValue;
        const headerElements = await this.baseWebElementRoot.locator(headerLocator).all();  
        
        CSReporter.info("Looking for a header with the name: " + columnName);
        for (let i = 0; i < headerElements.length; i++) {
            const elementText = (await headerElements[i].innerText()).trim();
            CSReporter.info("Found header with the name: " + elementText + " at column number: " + i);
            if (elementText.includes(columnName)) {
                return i;
            }
        }
        return -1;
    }

    /**
     * Identifies if a column name is present in the table header and returns the column number it is in
     * @param columnName The name of the column to look for
     * @returns The column number it is on the table
     */
    public async clickOnHeader(columnName: string) {
        const headerLocator = (await this.tableHeaderCell.getLocatorInfo()).selectorValue;
        const headerElements = await this.baseWebElementRoot.locator(headerLocator).all();  
        
        CSReporter.info("Looking for a header to click on with the name: " + columnName);
        for (const element of headerElements) {
            const elementText = (await element.innerText()).trim();
            if (elementText.includes(columnName)) {
                await element.click();
                CSReporter.pass("Clicked on the header with the name: " + columnName);
                await this.page.locator(this.tableRow).waitForVisible(); // Make sure the table has reloaded
                return;
            }
        }
    }

    public async getTableLength(): Promise<number> {
        const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
        return rows.length; 
    }

    /**
     * Returns the row locators that belong to the scoped table instance.
     * @returns The row locators for the current table root.
     */
    public async getRows(): Promise<Locator[]> {
        return await this.baseWebElementRoot.locator(this.tableRow).all();
    }

    /**
     * Finds the row whose cell under the given header contains the requested value,
     * then clicks the first anchor element in that row.
     * @param headerName the header name of the column the cell is in
     * @param cellValue The value of the cell to search for
     */
    public async clickOnCellContents(headerName: string, cellValue: string) {
        const row = await this.findMatchingRow(headerName, cellValue);
        await row.scrollIntoViewIfNeeded();
        await row.locator(this.clickObject).first().click();
        CSReporter.pass("Clicked on the link tied to the value: " + cellValue);
    }

    /**
     * Finds the row whose cell under the given header contains the requested value,
     * then clicks the first anchor element in that row.
     * @param headerName the header name of the column the cell is in
     * @param cellValue The value of the cell to search for
     */
    public async selectCheckboxOnRow(headerName: string, cellValue: string) {
        const row = await this.findMatchingRow(headerName, cellValue);
        await row.scrollIntoViewIfNeeded();
        await row.locator(this.tableCheckbox).first().click();
        CSReporter.pass("Clicked on the link tied to the value: " + cellValue);
    }

    /***
     * Finds a random checkbox on the table and selects it
     */
    public async selectRandomCheckbox(): Promise<number>{
        const rowNumber = (await this.baseWebElementRoot.locator(this.tableCheckbox).all()).length;
        const row = Math.floor(Math.random() * rowNumber);
        const button = (await this.baseWebElementRoot.locator(this.tableCheckbox)).nth(row);
        await button.scrollIntoViewIfNeeded();
        await button.click();
        return row;
    }

    /***
     * Finds a random checkbox on the table and selects it
     */
    public async isRowChecked(rowNumber: number): Promise<boolean>{
        const button = (await this.baseWebElementRoot.locator(this.tableCheckbox)).nth(rowNumber);
        return await button.isChecked();
    }

    /***
     * Finds the contents of a cell based on the column header and the cell value, then returns the text of all cells in that row as an array
     * @param row the row number to get the data from, starting at 0 for the first row
     */
    public async getSpecificRowData(row: number): Promise<string[]> {        
        const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
        CSReporter.info(`${rows.length} found when getting specific data for row number ${row}`);
        const cells = await rows[row].locator(this.tableRowCell).all();
        const rowData = [];
        for (const cell of cells) {
            const text = await cell.innerText();
            rowData.push(text.trim());
        }
        CSReporter.pass("Returning the row: " + rowData);
        return rowData;
    }

    /***
     * Finds the contents of a cell based on the column header and the cell value, then returns the text of all cells in that row as an array
     * @param headerName the header name of the column the cell is in
     * @param cellValue The value of the cell to search for
     */
    public async getRowData(headerName: string, cellValue: string): Promise<string[]> {
        const rowData = [];
        let row: Locator;
        try{
            row = await this.findMatchingRow(headerName, cellValue);
        }catch(error){
            CSReporter.warn(`${error}`);
            return [];
        }
        const cells = await row.locator(this.tableRowCell).all();
        
        for (const cell of cells) {
            await cell.scrollIntoViewIfNeeded();
            const text = await cell.innerText();
            rowData.push(text.trim());
        }
        CSReporter.pass("Found a row containg the text: " + cellValue);
        return rowData;
    }

    /**
     * Clicks on the next page button in the table pagination and waits for the table to load the next page
     */
    public async clickNextPage() {
        await this.tableNextPageButton.waitForVisible()
        await this.tableNextPageButton.scrollIntoViewIfNeeded();
        await this.tableNextPageButton.click();
        CSReporter.info("Clicked on the next page button");
        if(await this.tableLoadingIndicator.isVisible()){
            await this.tableLoadingIndicator.waitForHidden(); // Wait for the loading indicator to disappear before allowing further interactions
        }
        await this.page.locator(this.tableRow).filter({visible: true}).first().waitFor({ state: 'visible', timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000 }); // Make sure the table has reloaded
        CSReporter.pass("Table has loaded the next page");
    }

    /**
     * Clicks on the previous page button in the table pagination and waits for the table to load the last page
     */
    public async clickPreviousPage() {
        await this.tablePreviousPageButton.waitForVisible()
        await this.tablePreviousPageButton.scrollIntoViewIfNeeded();
        await this.tablePreviousPageButton.click();
        CSReporter.info("Clicked on the previous page button");
        if(await this.tableLoadingIndicator.isVisible()){
            await this.tableLoadingIndicator.waitForHidden(); // Wait for the loading indicator to disappear before allowing further interactions
        }
        await this.page.locator(this.tableRow).filter({visible: true}).first().waitFor({ state: 'visible', timeout: Number(process.env.NAVIGATION_TIMEOUT) || 10000 }); // Make sure the table has reloaded
        CSReporter.pass("Table has loaded the previous page");
    }

    /**
     * Selects an option from the table Pagination dropdown and waits for the table to update
     * @param optionToSelect The option to select from the dropdown (ex: "10 items per page", "25 items per page", etc)
     */
    public async selectTablePaginationOption(optionToSelect: string) {  
        await this.tableItemsDisplayedDropdown.waitForVisible();
        await this.tableItemsDisplayedDropdown.click();
        CSReporter.info("Clicked on the table Pagination dropdown");
        const options = await this.page.locator(this.tablePaginationDisplayOptions).all();
        for (const option of options) {
            const optionText = await option.innerText();
            if (optionText === optionToSelect) {
                await option.click();
                CSReporter.pass("Selected the table pagination option: " + optionToSelect);
                if(await this.tableLoadingIndicator.isVisible()){
                    await this.tableLoadingIndicator.waitForHidden(); // Wait for the loading indicator to disappear before allowing further interactions
                }
                await this.page.locator(this.tableRow).filter({visible: true}).first().waitFor({ state: 'visible', timeout: Number(process.env.ACTION_TIMEOUT) || 10000 }); // Make sure the table has reloaded
                return;
            }
        }
        throw new Error("Could not find the table pagination option: " + optionToSelect);
    }

    /**
     * Retrieves the data from a specific column in the table
     * @param columnNumber The column number to retrieve data from (1-based index)
     * @param allRows Whether to retrieve data from all rows or just the visible ones - OPTIONAL, defaults to false
     * @returns An array of strings containing the data from the specified column
     **/
    public async getColumnData(columnNumber: number, allRows: boolean = false): Promise<string[]> {
        await this.baseWebElementRoot.locator(this.tableRow).first().waitFor({ state: 'visible', timeout: Number(process.env.EXPECT_TIMEOUT) || 10000 });
        await this.page.waitForTimeout(1000); // Adding a small delay to ensure that the table has fully rendered before attempting to retrieve dat

        let columnData:string[] =[];
        if(allRows){
            while(!(await this.tableMaxItemsDisplayedlabel.innerText()).includes(` ${columnData.length} `)){
                const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
                CSReporter.debug(`Processing ${rows.length} rows of table data so far...`);
                columnData = columnData.concat(await Promise.all(rows.map(async (row: any) => {
                    return await row.locator(`td:nth-child(${columnNumber})`).filter({visible: true}).innerText();
                })));
                
                if(!await this.tableNextPageButton.isEnabled()){
                    break;
                }
                await this.clickNextPage();
            } // Should loop until the current items displayed is equal to the max items displayed, which means we are on the last page of the table
        } else{
            const rows = await this.baseWebElementRoot.locator(this.tableRow).all();
            columnData = await Promise.all(rows.map(async (row: any) => {
                return await row.locator(`td:nth-child(${columnNumber})`).filter({visible: true}).innerText();
            }));
        }
        CSReporter.pass("Returning the column data: " + columnData);
        return columnData;
    }
/* Retrieves today's date in mm/dd/yy format
     * @returns A string representing today's date in mm/dd/yy format
     **/ 
    public  async getTodaysDate(): Promise<string> {
       const today = new Date();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const yy = String(today.getFullYear()).slice(-2);
        const formattedDate = `${mm}/${dd}/${yy}`;
        console.log("Today's date in mm/dd/yy format: " + formattedDate);
        return formattedDate;
    }
}
