function loadMembers() {
    let members = JSON.parse(localStorage.getItem('members')) || [];
    let table = `<tr><th>Name</th><th>Phone</th><th>Plan</th><th>Fees</th><th>Action</th></tr>`;


    members.forEach((m, i) => {
        table += `<tr>
<td>${m.name}</td>
<td>${m.phone}</td>
<td>${m.plan}</td>
<td>${m.fees}</td>
<td><button class='btn' onclick='deleteMember(${i})'>Delete</button></td>
</tr>`;
    });


    document.getElementById('memberTable').innerHTML = table;
}


function addMember() {
    let name = document.getElementById('name').value;
    let phone = document.getElementById('phone').value;
    let plan = document.getElementById('plan').value;
    let fees = document.getElementById('fees').value;


    if (!name || !phone || !fees) return alert("Fill all fields");


    let members = JSON.parse(localStorage.getItem('members')) || [];


    members.push({ name, phone, plan, fees });
    localStorage.setItem('members', JSON.stringify(members));


    loadMembers();
}


function deleteMember(i) {
    let members = JSON.parse(localStorage.getItem('members')) || [];
    members.splice(i, 1);
    localStorage.setItem('members', JSON.stringify(members));
    loadMembers();
}


loadMembers();