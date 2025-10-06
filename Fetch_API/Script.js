console.log("Fetch API")
const temp = fetch("http://localhost:8000/users")

temp.then(res=> res.json()) //Chuyển đổi dữ liệu nhận về thành json
.then(data => console.log(data)) //Xử lý dữ liệu json
.catch(err => console.log(err))//Xử lý lỗi
.finally(() => console.log("Done"))//Luôn luôn chạy dù đúng hay sai

const fetchData = async () => {
    try {
        const res = await fetch("http://localhost:8000/users")
        const data = await res.json()
        console.log(data)
    } catch (error) {
        console.log(error)
    }
    finally {
        console.log("Done")
    }
}

fetchData()

