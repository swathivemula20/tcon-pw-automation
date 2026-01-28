/**
 * Cucumber.js Configuration
 * This file helps IDE plugins recognize step definitions
 */
module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      'test/**/**/*.steps.ts',
      'test/**/**/*.ts'
    ],
    publish: false
  }
};
