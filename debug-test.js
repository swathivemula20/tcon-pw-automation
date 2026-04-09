#!/usr/bin/env node
 
/**
 * Debug wrapper for PTF tests
 * This file allows you to set breakpoints in your test code
 * and provides a workaround for VS Code debugger argument passing issues
 */
 
// Set your test configuration here
const testConfig = {
    project: 'tcpw',
    features: 'test/tcw/features/TCW_First_Time_Client_Inquiry.feature',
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
 
// Set environment variables expected by the framework (matches package scripts)
if (testConfig.project) process.env.PROJECT = testConfig.project;
if (testConfig.env) process.env.ENVIRONMENT = testConfig.env;
// PWDEBUG=1 enables Playwright debug mode (set when not headless)
//process.env.PWDEBUG = testConfig.headless ? '0' : '1';

console.log('[DEBUG] Environment:', {
    PROJECT: process.env.PROJECT,
    ENVIRONMENT: process.env.ENVIRONMENT,
    //PWDEBUG: process.env.PWDEBUG,
});

// Load and run the framework
const frameworkPath = require.resolve('@computershare.cct/cs-playwright-test-framework/dist/index.js');
console.log('[DEBUG] Loading framework from:', frameworkPath);
const framework = require(frameworkPath);
if (framework && typeof framework.main === 'function') {
    // Call exported main() so the framework runs when required
    framework.main().catch(err => {
        console.error('[DEBUG] Framework main() failed:', err && err.message ? err.message : err);
        process.exit(1);
    });
}
else {
    // Fallback: if module runs on require (older behavior), still require it
    require(frameworkPath);
}