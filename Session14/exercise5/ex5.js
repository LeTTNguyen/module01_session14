let choice;
const students = [
  {
    name: "John",
    age: 21,
    id: "MSSV123",
  },
];
console.log(students);

do {
  console.log(`Quản lý danh sách sinh viên
        1. Thêm sinh viên mới
        2. Hiển thị danh sách sinh viên
        3. Xóa sinh viên theo ID`);
  choice = parseInt(prompt("Nhập lựa chọn của bạn: "));
  switch (choice) {
    case 1:
      let name = prompt("Nhập tên: ");
      let age = parseInt(prompt("Nhập tuổi: "));
      let id = prompt("Nhập mã số sinh viên: ");

      if (name === "" || isNaN(age) || age < 0) {
        console.log("Dữ liệu không hợp lệ!");
      } else {
        students.push({ name, age, id });
        console.log("Thêm sinh viên thành công");
        console.log(students);
      }
      break;
    case 2:
      if (students.length === 0) {
        console.log("Danh sách sinh viên trống!");
      } else {
        console.log("Danh sách sinh viên:");
        students.forEach((st, i) => {
          console.log(`${i + 1}. Tên: ${st.name}
    Tuổi: ${st.age}
    MSSV: ${st.id}`);
        });
        //************ */
        // Object.values(students).forEach((student) => {
        //   console.log(`Tên: ${student.name}`);
        //   console.log(`Tuổi: ${student.age}`);
        //   console.log(`MSSV: ${student.id}`);
        // });
        //*************** */
        // for (let i = 0; i < students.length; i++) {
        //   console.log(
        //     i +
        //       1 +
        //       ". " +
        //       "Tên: " +
        //       students[i].name +
        //       " - Tuổi:" +
        //       students[i].age +
        //       " - MSSV:" +
        //       students[i].id
        //   );
        // }
      }

      break;
    case 3:
      let idDelete = prompt("Nhập MSSV cần xóa: ");
      let index = students.findIndex((student) => student.id === idDelete);
      if (index !== -1) {
        students.splice(index, 1);
        console.log("Đã xóa");
      } else {
        console.log("Không tìm thấy ID sinh viên!");
      }
      break;
    default:
      console.log("Lựa chọn không hợp lệ!");
  }
} while (choice > 0 && choice <= 3);
