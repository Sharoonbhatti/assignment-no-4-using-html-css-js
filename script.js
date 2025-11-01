// 1. Declare 3 variables in one statement
let name, age, city;

// 2. 5 legal & 5 illegal variables...

// Legal variable names (these work fine)
let firstName, $price, _total, user1, myVariable;

// Illegal variable names (commented out to avoid errors)
// let 1user;         |(no) starts with number
// let my-name;       |(no) contains hyphen
// let var;           |(no) reserved keyword
// let @age;          |(no) contains special character
// let user name;     |(no) space not allowed

// 3. Display rules in browser
let output = `
<b>Variable Names: Legal & Illegal | JavaScript</b><br><br>
<b>Rules for naming JS variables:</b><br><br>

1️⃣ Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b> and <b>_</b>.<br>
&nbsp;&nbsp;For example: <b>$my_1stVariable</b><br><br>

2️⃣ Variables must begin with a <b>letter</b>, <b>$</b> or <b>_</b>.<br>
&nbsp;&nbsp;For example: <b>$name</b>, <b>_name</b> or <b>name</b><br><br>

3️⃣ Variable names are case <b>sensitive</b>.<br><br>

4️⃣ Variable names should not be JS <b>keywords</b>.<br><br>

5️⃣ Example of <b>Legal Variables:</b> firstName, $price, _total, user1, myVariable.<br>
6️⃣ Example of <b>Illegal Variables:</b> 1user, my-name, var, @age, user name.
`;

document.getElementById("output").innerHTML = output;
