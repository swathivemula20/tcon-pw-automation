#!/usr/bin/env node
 
/**
 * Debug wrapper for PTF tests
 * This file allows you to set breakpoints in your test code
 * and provides a workaround for VS Code debugger argument passing issues
 */
 
// Set your test configuration here
const testConfig = {
    project: 'tcpw',
    features: 'test/tca/features/TCA_ValidateHelpContent_Document_PostTCW.feature',
    env: 'sit',
    headless: false,
};
 
// Convert config to command line arguments
const args = [];
Object.entries(testConfig).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
        args.push(`--${key}=${value}`);
    }
});
 
console.log('[DEBUG] Running with arguments:', args);
 
// Set process.argv to simulate command line execution
process.argv = [
    process.argv[0], // node
    process.argv[1], // this script
    ...args
];
 
// Load and run the framework
const frameworkPath = require.resolve('@computershare.cct/cs-playwright-test-framework/dist/index.js');
console.log('[DEBUG] Loading framework from:', frameworkPath);
require(frameworkPath);