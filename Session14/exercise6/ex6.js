const books = [
  {
    id: "A123",
    nameBook: "Đồi Gió Hú",
    author: "Emily Bronte",
    yearPublication: "1847",
  },
  {
    id: "A124",
    nameBook: "Những người khốn khổ",
    author: "Victor Hugo",
    yearPublication: "1862",
  },
];
let choice;
do {
  console.log("Quản lý Sách:");
  console.log(`1. Thêm sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách theo tên
4. Xóa sách theo ID
5. Thoát chương trình`);
  choice = parseInt(prompt("Nhập lựa chọn của bạn:"));
  switch (choice) {
    case 1:
      let id = prompt("Nhập ID:");
      let nameBook = prompt("Nhập tên sách:");
      let author = prompt("Nhập tác giả:");
      let yearPublication = prompt("Nhập năm xuất bản:");
      if (
        id === "" ||
        nameBook === "" ||
        author === "" ||
        yearPublication === ""
      ) {
        console.log("Nhập thiếu thông tin!");
      } else {
        books.push({ id, nameBook, author, yearPublication });
        console.log("Đã thêm");
        console.log(books);
      }
      break;
    case 2:
      if (books.length === 0) {
        console.log("Danh sách trống!");
      } else {
        console.log("---------Danh sách Sách-------");
        for (let book of books) {
          console.log(
            `ID: ${book.id} - Tên sách: ${book.nameBook} - Tên tác giả: ${book.author} - Năm xuất bản: ${book.yearPublication}`
          );
        }
      }
      break;
    case 3:
      let bookFind = prompt("Nhập tên sách cần tìm: ");
      let index = books.findIndex((b) =>
        b.nameBook.toLowerCase().includes(bookFind.toLowerCase())
      );
      if (index !== -1) {
        console.log("Đẫ tìm thấy");
        console.log(books[index]);
      } else {
        console.log("Không tìm thấy!");
      }
      break;
    case 4:
      let idDelete = prompt("Nhập ID cần xóa");
      let indexID = books.findIndex((b) => b.id === idDelete);
      if (indexID !== -1) {
        books.splice(indexID, 1);
        console.log("Đã xóa");
        console.log(books);
      } else {
        console.log("Không tìm thấy ID cần xóa!");
      }
      break;
    case 5:
      console.log("Thoát chương trình");
      break;
    default:
      console.log("Lựa chọn không hợp lệ!");
  }
} while (choice <= 0 && choice > 6);
