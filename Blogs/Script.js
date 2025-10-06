console.log("Script loaded");

const fetchBlogs = async () => {
  const res = await fetch("http://localhost:8000/blogs");
  const data = await res.json();

  const tbody = document.querySelector("#blogs tbody");
  if (data.length === 0) {
    tbody.innerHTML = "<tr><td colspan='3'>No blogs found</td></tr>";
    return;
  }
  tbody.innerHTML = data
    .map(
      (blog) => `
        <tr>
            <td>${blog.id}</td>
            <td>${blog.title}</td>
            <td>${blog.author}</td>
            <td>${blog.content}</td>
            <td><button
            data-id=${blog.id}
            class="delete-btn">
            Delete
            </button></td>
        </tr>
    `
    )
    .join("");
};

const handleAddNewBlog = () => {
  const title = document.getElementById("title");
  const author = document.getElementById("author");
  const content = document.getElementById("content");
  const saveBlog = document.getElementById("btnSave");

  saveBlog.addEventListener("click", async () => {
    const rawResponse = await fetch("http://localhost:8000/blogs", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title.value,
        author: author.value,
        content: content.value,
      }),
    });
    const data = await rawResponse.json();
    localStorage.setItem("myBlog",JSON.stringify(data))
    console.log(data);
    // Xóa nội dung trong các ô input
    title.value = "";
    author.value = "";
    content.value = "";
  });
};


handleAddNewBlog();
fetchBlogs();

const blogListBody = document.querySelector("#blogs tbody");
if (blogListBody) {
  blogListBody.addEventListener("click", async function (event) {
    // Kiểm tra xem phần tử được click có phải là nút delete không
    if (event.target.classList.contains("delete-btn")) {
      const blogId = event.target.getAttribute("data-id"); // Lấy id của blog

      // Hỏi xác nhận trước khi xóa
      if (confirm(`Bạn có chắc chắn muốn xóa blog có ID là ${blogId} không?`)) {
        try {
          // Gửi yêu cầu DELETE đến server
          const response = await fetch(`http://localhost:8000/blogs/${blogId}`, {
            method: "DELETE",
          });

          if (response.ok) {
            alert("Xóa thành công!");
            // Tải lại danh sách blog để cập nhật giao diện
            fetchBlogs();
          } else {
            alert("Xóa thất bại. Vui lòng thử lại.");
          }
        } catch (error) {
          console.error("Lỗi khi xóa blog:", error);
          alert("Đã có lỗi xảy ra.");
        }
      }
    }
  });
}
