//Task 1 : craete a user profile array
let profile = ["Alice", 25, true, {city: "New York"}, ["reading", "painting", "dancing"]];

//Task2: Access and display values
console.log(profile[0]);                  // prints user name "Alice"
console.log(profile[4][1]);               // prints second hobby "painting"

//Task3: Modify profile data
profile[1] = 32;                         //updates age from 25 to 32
profile[4][3] = "singing";               // add new hobby at index 3

//Task4: Display updated profile
console.log(profile);                     // prints full updated profile



