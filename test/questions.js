// [message, expected action, expected article or ticket category]
// The first list was used to adjust the bot. The second was used only for the final test.
exports.tuning = [
 ["How do I add a new user?","answer","KB-01"],["How can I remove someone who left the company?","answer","KB-02"],
 ["I forgot my password","answer","KB-03"],["How to filter bills by date in the API","answer","KB-08"],
 ["What does total charges mean?","answer","KB-12"],["What is a primary and secondary provider?","answer","KB-13"],
 ["API returns only 100 records","answer","KB-09"],["difference between usage and demand","answer","KB-14"],
 ["The June invoice is missing for account 4471209","ticket","Missing bill"],["Our May bill is wrong","ticket","Wrong data on a bill"],
 ["There is a gap in our history for account 5582014","ticket","History gap"],["I want to talk to a person","ticket","Other"],
 ["Do you sell solar panels?","unknown",""],["users","suggest",""]
];
exports.final = [
 ["How do I invite a colleague?","answer","KB-01"],["Can I give a viewer admin rights?","answer","KB-02"],
 ["How do I export my bills to Excel?","answer","KB-04"],["How do I connect a new utility account?","answer","KB-05"],
 ["We changed the password on the utility website, where do we update it?","answer","KB-06"],["Where can I generate an API token?","answer","KB-07"],
 ["How do I filter by provider and date range?","answer","KB-08"],["How to get the next page of results","answer","KB-09"],
 ["What does error 429 mean?","answer","KB-10"],["Can you notify our system when a new bill is ready?","answer","KB-11"],
 ["Does total charges include taxes?","answer","KB-12"],["Why are there two providers on one bill?","answer","KB-13"],
 ["What is the difference between kW and kWh?","answer","KB-14"],["What does billing period mean?","answer","KB-15"],
 ["Can one account have many meters?","answer","KB-16"],["What does secondary provider mean?","answer","KB-13"],
 ["Invoice missing for account 7719034","ticket","Missing bill"],["We haven't received our October bill","ticket","Missing bill"],
 ["The usage on this bill is incorrect","ticket","Wrong data on a bill"],["Our provider login failed again for 6620175","ticket","Provider login failure"],
 ["Three months are missing from our history","ticket","History gap"],["Why is my August statement not showing?","ticket","Missing bill"],
 ["We were charged twice in the July invoice","ticket","Wrong data on a bill"],["Our API calls are failing since morning","ticket","API error"],
 ["Please raise a ticket","ticket","Other"],["Account 8830127 stopped updating in September","ticket",""],
 ["The amount you show does not match the paper copy","ticket","Wrong data on a bill"],["Nothing has come through for our Pune site since March","ticket",""],
 ["What is the weather today?","unknown",""],["Can you give us a discount?","unknown",""]
];
