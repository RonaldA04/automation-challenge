module.exports = {
  testEnvironment: 'node',

  verbose: true,

  testTimeout: 30000,

  reporters: [
    'default',
    [
      'jest-html-reporters',
      {
        publicPath: './reports',
        filename: 'report.html',
        expand: true
      }
    ],
    [
      'jest-junit',
      {
        outputDirectory: './reports',
        outputName: 'junit.xml'
      }
    ]
  ]
};