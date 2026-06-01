let generator = require("generate-password");

let passwords = generator.generateMultiple(5, {
  length: 10,
  uppercase: false,
 

});

// [ 'hnwulsekqn', 'qlioullgew', 'kosxwabgjv' ]
console.log(passwords);
