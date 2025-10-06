const fetchUsers = async ()=>{
    const res = await fetch("http://localhost:8000/users")
    const data = await res.json();
    console.log(data);

    const tbody = document.querySelector("#users tbody");
    if (data.length === 0) {
        tbody.innerHTML = "<tr><td colspan='3'>No users found</td></tr>";
        return;
    }
    tbody.innerHTML = data.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
        </tr>
    `).join("");
}
fetchUsers();