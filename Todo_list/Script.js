const saveBtn = document.getElementById("btnSave");
const inputTodo = document.getElementById("name");

function getrandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min)) + min; //The maximum is exclusive and the minimum is inclusive
}
if (saveBtn) {
  inputTodo.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      saveBtn.click();
    }
  }); //Nhấn enter để lưu
  saveBtn.addEventListener("click", function () {
    const crurentTodo = localStorage.getItem("myTodo"); // Lấy dữ liệu từ localStorage
    if (inputTodo.value.trim() === "") {
      alert("Vui lòng nhập tên công việc");
      return;
    }
    const myTodo = {
      id: getrandomInt(1, 100),
      name: inputTodo.value,
    }; // Tạo object để lưu
    if (crurentTodo) {
      const todoArr = JSON.parse(crurentTodo); // Chuyển chuỗi JSON thành object
      todoArr.push(myTodo);
      localStorage.setItem("myTodo", JSON.stringify(todoArr)); // Chuyển object thành chuỗi JSON để lưu
    } else {
      localStorage.setItem("myTodo", JSON.stringify([myTodo])); // Chuyển object thành chuỗi JSON để lưu
    }

    alert("Lưu thành công");
    window.open("TodoPage.html", "_blank");
  });
}
const renderTodo = () => {
  const crurentTodo = localStorage.getItem("myTodo"); // Lấy dữ liệu từ localStorage
  if (crurentTodo) {
    const todoArr = JSON.parse(crurentTodo); // Chuyển chuỗi JSON thành object
    const tbody = document.querySelector("#todoList tbody"); // Lấy phần tử tbody trong bảng
    if (todoArr.length === 0) {
      tbody.innerHTML = "<tr><td colspan='2'>No todos found</td></tr>";
      return;
    } else {
      tbody.innerHTML = todoArr
        .map(
          (todo) => `
        <tr>
            <td>${todo.id}</td>
            <td>${todo.name}</td>
            <td><button
            data-id=${todo.id}
            class="delete-btn">
            Delete
            </button></td>
        </tr>
      `
        )
        .join("");
    }
  } else {
    const tbody = document.querySelector("#todoList tbody");
    tbody.innerHTML = "<tr><td colspan='2'>No todos found</td></tr>";
  }
};
renderTodo();

const todoListBody = document.querySelector("#todoList tbody");
if (todoListBody) {
  todoListBody.addEventListener("click", function (event) {
    // Kiểm tra xem phần tử được click có phải là nút delete không
    if (event.target.classList.contains("delete-btn")) {
      const todoId = event.target.getAttribute("data-id");// Lấy id của todo từ thuộc tính data-id
      const crurentTodo = localStorage.getItem("myTodo");
      if (crurentTodo) {
        let todoArr = JSON.parse(crurentTodo);
        todoArr = todoArr.filter((todo) => todo.id != todoId);// Lọc bỏ todo có id trùng với id cần xóa
        localStorage.setItem("myTodo", JSON.stringify(todoArr));
        alert("Xóa thành công");
        renderTodo();
      }
    }
  });
}