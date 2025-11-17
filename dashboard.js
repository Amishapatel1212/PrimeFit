function loadDashboard() {
    let members = JSON.parse(localStorage.getItem('members')) || [];
    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];


    let totalFees = members.reduce((a, b) => a + Number(b.fees), 0);
    let totalExp = expenses.reduce((a, b) => a + Number(b.amount), 0);


    document.getElementById('stats').innerHTML = `
<div style='display:flex; gap:20px;'>
<div style='padding:20px; background:#e0f2fe; border-radius:10px; flex:1;'>
<h3>Total Members</h3>
<p>${members.length}</p>
</div>


<div style='padding:20px; background:#dcfce7; border-radius:10px; flex:1;'>
<h3>Total Fees</h3>
<p>₹${totalFees}</p>
</div>


<div style='padding:20px; background:#fee2e2; border-radius:10px; flex:1;'>
<h3>Total Expenses</h3>
<p>₹${totalExp}</p>
</div>


<div style='padding:20px; background:#fef9c3; border-radius:10px; flex:1;'>
<h3>Profit</h3>
<p>₹${totalFees - totalExp}</p>
</div>
</div>
`;
}


loadDashboard();