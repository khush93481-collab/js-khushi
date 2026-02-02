const accountId = 144553
let accountEmail="khushi88@google.com"
var accountPassword="12345"
accountCity="Jaipur"

// accountId=2 // Not allowed  bcz this is const
 
/*
perfer not tp use var
bcz of issue in block scope and functional scope
*/


accountEmail ="hc@hc.com"
accountPassword="21221"
accountCity="Bengaluru"



console.log(accountId);

console.table([accountId,accountEmail,accountPassword,accountCity])
