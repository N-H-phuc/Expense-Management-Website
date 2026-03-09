let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let chart;

function save(){

localStorage.setItem("expenses", JSON.stringify(expenses));

}

function addExpense(){

let name = document.getElementById("name").value;

let money = document.getElementById("money").value;

let category = document.getElementById("category").value;

if(name=="" || money==""){

alert("Nhập đầy đủ");

return;

}

expenses.push({

name,
money,
category

});

save();

render();

}

function deleteExpense(index){

expenses.splice(index,1);

save();

render();

}

function render(){

let list = document.getElementById("list");

list.innerHTML="";

let total=0;

expenses.forEach((e,i)=>{

total += Number(e.money);

list.innerHTML += `
<div class="item">
<div>
<b>${e.name}</b><br>
${e.category} - ${e.money} VND
</div>

<button class="delete" onclick="deleteExpense(${i})">X</button>

</div>
`;

});

document.getElementById("total").innerText = total;

renderChart();

}

function renderChart(){

let categories={

"Ăn uống":0,
"Đi lại":0,
"Giải trí":0,
"Khác":0

};

expenses.forEach(e=>{

categories[e.category]+=Number(e.money);

});

let data = {

labels:Object.keys(categories),

datasets:[{

data:Object.values(categories),

backgroundColor:[

"#ff6384",
"#36a2eb",
"#ffce56",
"#4caf50"

]

}]

};

let ctx = document.getElementById("chart");

if(chart){

chart.destroy();

}

chart = new Chart(ctx,{

type:"pie",

data:data

});

}

function exportExcel(){

let worksheet = XLSX.utils.json_to_sheet(expenses);

let workbook = XLSX.utils.book_new();

XLSX.utils.book_append_sheet(workbook,worksheet,"ChiTieu");

XLSX.writeFile(workbook,"chi_tieu.xlsx");

}

render();