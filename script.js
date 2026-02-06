// 1. Định nghĩa Class Student (OOP)
class Student {
    constructor(maSV, hoTen, ngaySinh, lopHoc, gpa) {
        this.maSV = maSV;
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lopHoc = lopHoc;
        this.gpa = gpa;
    }

    // Phương thức cập nhật thông tin
    updateInfo(hoTen, ngaySinh, lopHoc, gpa) {
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.lopHoc = lopHoc;
        this.gpa = gpa;
    }
}

// Mảng lưu danh sách sinh viên
let studentList = [];

// Hàm hiển thị bảng (Render)
function renderTable() {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = ""; // Xóa nội dung cũ

    for (let i = 0; i < studentList.length; i++) {
        const s = studentList[i];
        const row = `
            <tr>
                <td>${s.maSV}</td>
                <td>${s.hoTen}</td>
                <td>${s.ngaySinh}</td>
                <td>${s.lopHoc}</td>
                <td>${s.gpa}</td>
                <td>
                    <button onclick="chuanBiSua(${i})">Sửa</button>
                    <button onclick="xoaSinhVien(${i})">Xóa</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    }
}

// Hàm lấy dữ liệu từ Form
function layDuLieuTuForm() {
    const maSV = document.getElementById("maSV").value;
    const hoTen = document.getElementById("hoTen").value;
    const ngaySinh = document.getElementById("ngaySinh").value;
    const lopHoc = document.getElementById("lopHoc").value;
    const gpa = document.getElementById("gpa").value;
    
    return { maSV, hoTen, ngaySinh, lopHoc, gpa };
}

// Hàm Thêm Sinh Viên
function themSinhVien() {
    const data = layDuLieuTuForm();

    if (!data.maSV || !data.hoTen) {
        alert("Vui lòng nhập Mã SV và Tên!");
        return;
    }

    const sv = new Student(data.maSV, data.hoTen, data.ngaySinh, data.lopHoc, data.gpa);
    studentList.push(sv);
    
    renderTable();
    resetForm();
}

// Hàm chuẩn bị sửa (Load dữ liệu lên form)
function chuanBiSua(index) {
    const sv = studentList[index];
    
    document.getElementById("maSV").value = sv.maSV;
    document.getElementById("maSV").disabled = true; // Cấm sửa ID
    document.getElementById("hoTen").value = sv.hoTen;
    document.getElementById("ngaySinh").value = sv.ngaySinh;
    document.getElementById("lopHoc").value = sv.lopHoc;
    document.getElementById("gpa").value = sv.gpa;
    document.getElementById("edit-index").value = index;

    // Đổi nút hiển thị
    document.getElementById("btnAdd").classList.add("hidden");
    document.getElementById("btnUpdate").classList.remove("hidden");
    document.getElementById("btnCancel").classList.remove("hidden");
}

// Hàm cập nhật sinh viên
function capNhatSinhVien() {
    const index = document.getElementById("edit-index").value;
    const data = layDuLieuTuForm();
    
    // Gọi phương thức updateInfo của đối tượng
    studentList[index].updateInfo(data.hoTen, data.ngaySinh, data.lopHoc, data.gpa);
    
    renderTable();
    huyCapNhat();
}

// Hàm xóa sinh viên
function xoaSinhVien(index) {
    if (confirm("Bạn chắc chắn muốn xóa?")) {
        studentList.splice(index, 1);
        renderTable();
    }
}

// Hàm Reset Form và trạng thái nút
function huyCapNhat() {
    resetForm();
    document.getElementById("maSV").disabled = false;
    document.getElementById("btnAdd").classList.remove("hidden");
    document.getElementById("btnUpdate").classList.add("hidden");
    document.getElementById("btnCancel").classList.add("hidden");
}

function resetForm() {
    document.getElementById("maSV").value = "";
    document.getElementById("hoTen").value = "";
    document.getElementById("ngaySinh").value = "";
    document.getElementById("lopHoc").value = "";
    document.getElementById("gpa").value = "";
    document.getElementById("edit-index").value = "";
}