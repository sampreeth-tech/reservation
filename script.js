// Total Tables

let tables = [
1,2,3,4,5,
6,7,8,9,10
];

// Reservations Array

let reservations = [];

// Show Available Tables

function displayTables(){

let available = "";

for(let i=0;i<tables.length;i++){

available +=
"<div class='table available'>Table "
+ tables[i] +
"</div>";

}

document.getElementById(
"availableTables"
).innerHTML = available;

displayReservations();

}

// Reserve Table

function reserveTable(){

let name =
document.getElementById(
"customerName"
).value;

let phone =
document.getElementById(
"phone"
).value;

if(name==="" || phone===""){

alert(
"Enter Customer Details"
);

return;

}

if(tables.length===0){

alert(
"No Tables Available"
);

return;

}

let tableNo =
tables.shift();

reservations.push({

name:name,
phone:phone,
table:tableNo

});

displayTables();

alert(
"Table " +
tableNo +
" Reserved Successfully"
);

document.getElementById(
"customerName"
).value="";

document.getElementById(
"phone"
).value="";

}

// Recursive Search

function recursiveSearch(
name,
index=0
){

if(index>=reservations.length){

return -1;

}

if(
reservations[index]
.name.toLowerCase()
===
name.toLowerCase()
){

return index;

}

return recursiveSearch(
name,
index+1
);

}

// Search Reservation

function searchReservation(){

let name =
document.getElementById(
"searchName"
).value;

let pos =
recursiveSearch(name);

if(pos!==-1){

document.getElementById(
"searchResult"
).innerHTML=

`
<h3>Reservation Found</h3>

<p>
Customer:
${reservations[pos].name}
</p>

<p>
Phone:
${reservations[pos].phone}
</p>

<p>
Table:
${reservations[pos].table}
</p>
`;

}
else{

document.getElementById(
"searchResult"
).innerHTML=

"<h3>Reservation Not Found</h3>";

}

}

// Cancel Reservation

function cancelReservation(){

let name =
document.getElementById(
"cancelName"
).value;

let pos =
recursiveSearch(name);

if(pos===-1){

alert(
"Reservation Not Found"
);

return;

}

let tableNo =
reservations[pos].table;

tables.push(tableNo);

tables.sort(
(a,b)=>a-b
);

reservations.splice(
pos,
1
);

displayTables();

alert(
"Reservation Cancelled"
);

document.getElementById(
"cancelName"
).value="";

}

// Display Reserved Tables

function displayReservations(){

let output="";

for(
let i=0;
i<reservations.length;
i++
){

output +=

`
<div class='table reserved'>

Customer :
${reservations[i].name}

<br>

Phone :
${reservations[i].phone}

<br>

Table :
${reservations[i].table}

</div>
`;

}

document.getElementById(
"reservedTables"
).innerHTML=
output;

}

// Initial Load

displayTables();