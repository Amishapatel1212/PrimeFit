function loadExpenses() {
    let exp = JSON.parse(localStorage.getItem('expenses')) || [];
    let table = `<tr><th>Title</th><th>Amount</th><th>Action</th></tr>`;


    exp.forEach((e, i) => {
        table += `<tr>
<td>${e.title}</td>
<td>${e.amount}</td>
<td><button class='btn' onclick='deleteExpense(${i})'>Delete</button></td>
</tr>`;
    });


    document.getElementById('expenseTable').innerHTML = table;
}


function addExpense() {
    let title = document.getElementById('expenseName').value;
    let amount = document.getElementById('expenseAmount').value;


    if (!title || !amount) return alert("Fill all fields");


    let exp = JSON.parse(localStorage.getItem('expenses')) || [];
    exp.push({ title, amount });


    localStorage.setItem('expenses', JSON.stringify(exp));
    loadExpenses();
}


function deleteExpense(i) {
    let exp = JSON.parse(localStorage.getItem('expenses')) || [];
    exp.splice(i, 1);
    localStorage.setItem('expenses', JSON.stringify(exp));
    loadExpenses();
}


loadExpenses();