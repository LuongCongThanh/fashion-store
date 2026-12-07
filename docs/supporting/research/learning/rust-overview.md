# Cẩm nang tổng quan về Rust

## Mục tiêu và phạm vi

Tài liệu này giới thiệu các khái niệm cốt lõi, hệ sinh thái và lộ trình học Rust, kèm một REST API mẫu để liên kết kiến thức với ứng dụng thực tế. Rust có rất nhiều crate và chi tiết chuyên sâu; tài liệu này là bản đồ tổng quan, không phải danh mục đầy đủ mọi thư viện.

## 1. Rust là gì?

Rust là ngôn ngữ lập trình biên dịch, kiểu tĩnh, thường dùng để tạo chương trình chạy trực tiếp trên máy. Điểm nổi bật là **ownership** — cơ chế quản lý bộ nhớ được kiểm tra lúc biên dịch, không cần garbage collector.

Rust phù hợp với:

- Công cụ dòng lệnh, xử lý dữ liệu và phần mềm hệ thống.
- Dịch vụ backend cần hiệu năng và kiểm soát tài nguyên.
- Thành phần WebAssembly, mạng, nhúng và một số ứng dụng game.

Đổi lại, Rust thường có đường cong học tập cao hơn: cần hiểu quyền sở hữu dữ liệu và vòng đời của tham chiếu trước khi code biên dịch.

## 2. Cú pháp cơ bản

`let` mặc định tạo biến không thể gán lại; dùng `mut` nếu cần thay đổi. Rust thường suy luận kiểu, nhưng có thể ghi rõ kiểu khi cần.

```rust
fn greeting(name: &str) -> String {
    format!("Xin chào, {name}!")
}

fn main() {
    let mut count = 0;
    count += 1;

    println!("{} ({count})", greeting("Rust"));
}
```

Một vài điểm cú pháp đáng nhớ:

- Hàm dùng `fn`; kiểu trả về ghi sau `->`.
- Biểu thức cuối hàm không có dấu `;` là giá trị trả về.
- `if`, `match` và block `{}` có thể tạo ra giá trị.
- `String` là chuỗi có thể thay đổi; `&str` thường dùng để mượn chuỗi.

## 3. Ownership và borrowing

Mỗi giá trị có một **chủ sở hữu**. Khi chủ sở hữu ra khỏi phạm vi, giá trị được dọn dẹp. Gán một số kiểu dữ liệu sẽ **move** quyền sở hữu:

```rust
let first = String::from("Rust");
let second = first;
// first không còn dùng được ở đây
```

Thay vì chuyển quyền sở hữu, có thể **mượn** dữ liệu qua reference:

```rust
fn char_count(text: &str) -> usize {
    text.chars().count()
}

let name = String::from("Rust");
let count = char_count(&name);
// name vẫn dùng được
```

Quy tắc borrowing thường gặp:

- Có thể có nhiều tham chiếu chỉ đọc `&T` cùng lúc.
- Hoặc có một tham chiếu thay đổi `&mut T`.
- Không thể vừa có tham chiếu đọc vừa có tham chiếu thay đổi đến cùng dữ liệu trong cùng thời điểm.

Các quy tắc này giúp Rust phát hiện nhiều lỗi như dùng dữ liệu đã bị giải phóng hoặc sửa dữ liệu đồng thời không an toàn, trước khi chương trình chạy.

**Lifetime** mô tả quan hệ thời gian sống giữa tham chiếu và dữ liệu được tham chiếu. Trình biên dịch thường suy luận được; chỉ cần ghi lifetime rõ trong một số trường hợp, chẳng hạn khi trả về tham chiếu từ hàm.

## 4. Kiểu dữ liệu và cấu trúc chương trình

Các nhóm kiểu phổ biến:

- Số: `i32`, `u64`, `f64`.
- Logic và ký tự: `bool`, `char`.
- Chuỗi: `String`, `&str`.
- Bộ sưu tập: `Vec<T>`, `HashMap<K, V>`.
- Kiểu kết hợp: tuple, array, struct, enum.

`struct` gom dữ liệu thành một kiểu có tên; `enum` biểu diễn một trong nhiều trường hợp:

```rust
struct Task {
    id: u64,
    title: String,
    done: bool,
}

enum Lookup {
    Found(Task),
    Missing,
}
```

`match` xử lý các nhánh một cách tường minh; trình biên dịch kiểm tra các nhánh của enum:

```rust
match lookup {
    Lookup::Found(task) => println!("{}", task.title),
    Lookup::Missing => println!("Không tìm thấy"),
}
```

Dùng `impl` để định nghĩa phương thức cho kiểu. `&self` chỉ mượn để đọc, `&mut self` mượn để sửa, còn `self` nhận quyền sở hữu.

## 5. Generics và traits

**Generics** cho phép viết logic dùng được với nhiều kiểu. **Trait** định nghĩa hành vi mà các kiểu có thể triển khai, gần với interface trong nhiều ngôn ngữ khác.

```rust
trait Describe {
    fn describe(&self) -> String;
}
```

Traits cũng là nền tảng của nhiều tính năng hệ sinh thái, như định dạng debug, so sánh, chuyển đổi kiểu và serialization. Rust thường dùng trait bounds để yêu cầu kiểu generic có một hành vi cụ thể.

## 6. Xử lý lỗi

Rust không dùng exception làm cơ chế chính cho lỗi thường gặp. Hai kiểu quan trọng là:

- `Option<T>`: có giá trị (`Some`) hoặc không có (`None`).
- `Result<T, E>`: thành công (`Ok`) hoặc lỗi (`Err`).

Toán tử `?` truyền lỗi lên hàm gọi, giúp tránh lồng nhiều `match`. Nên xử lý hoặc truyền lỗi có chủ đích; `unwrap()` có thể làm chương trình panic nên thường không phù hợp với lỗi đầu vào hay lỗi vận hành trong ứng dụng thực tế.

## 7. Cargo, modules và thư viện

**Cargo** quản lý dự án, dependencies, build và test. Các lệnh cơ bản:

```text
cargo new hello-rust
cargo check
cargo run
cargo test
cargo fmt
cargo clippy
```

- `cargo check` kiểm tra nhanh mà không tạo binary hoàn chỉnh.
- `cargo fmt` định dạng code.
- `cargo clippy` đưa ra cảnh báo và gợi ý chất lượng code.
- **crates.io** là kho package phổ biến; **docs.rs** lưu tài liệu của nhiều crate.

Dự án nhỏ thường bắt đầu ở `src/main.rs`; thư viện thường có `src/lib.rs`. Khi dự án lớn hơn, chia thành modules để giữ các phần liên quan gần nhau. Không nên thêm crate chỉ vì tiện lợi mà chưa xem xét mức độ duy trì, license, dependencies và nhu cầu thực tế.

## 8. Collections, iterators và quản lý bộ nhớ

- `Vec<T>` là danh sách có thể tăng kích thước.
- `HashMap<K, V>` lưu cặp khóa/giá trị.
- Iterators hỗ trợ xử lý chuỗi thao tác như `map`, `filter`, `collect`.

Rust tự động dọn dẹp phần lớn tài nguyên khi giá trị ra khỏi phạm vi. Khi cần chia sẻ hoặc biểu diễn sở hữu đặc biệt, các kiểu hay gặp gồm:

- `Box<T>`: dữ liệu sở hữu đặt trên heap.
- `Rc<T>` / `Arc<T>`: chia sẻ quyền sở hữu; `Arc` hỗ trợ dùng an toàn giữa các thread khi kiểu bên trong đáp ứng yêu cầu.
- `RefCell<T>` / `Mutex<T>`: cho phép sửa dữ liệu qua một số mô hình kiểm tra lúc chạy hoặc đồng bộ.

Đây là các công cụ cho những tình huống khác nhau, không phải thứ cần dùng mặc định ở mọi nơi.

## 9. Concurrency và async

Rust giúp ngăn nhiều lỗi truy cập dữ liệu đồng thời bằng hệ thống kiểu và các trait như `Send`/`Sync`. Có thể dùng thread, channel, khóa đồng bộ hoặc thư viện concurrency chuyên biệt.

**Async không đồng nghĩa với tự động chạy song song.** Một hàm `async` tạo ra future; thường cần runtime như Tokio để thực thi các future. Với backend, Tokio thường đi cùng Axum. Khi viết async, cần chú ý không giữ khóa đồng bộ lâu hoặc qua điểm `.await` nếu việc đó có thể chặn công việc khác.

## 10. Macros và `unsafe`

- **Macros** sinh hoặc biến đổi code trong quá trình biên dịch. Chúng hữu ích nhưng có thể làm code khó truy vết nếu lạm dụng.
- **Unsafe Rust** cho phép một số thao tác mà trình biên dịch không thể tự xác minh đầy đủ, như dereference raw pointer. `unsafe` không tự làm code thành sai, nhưng đặt thêm trách nhiệm lên người viết. Nên giữ phần unsafe nhỏ, cô lập và có kiểm thử phù hợp.

## 11. Một số framework web Rust

Không có framework “tốt nhất” cho mọi dự án. Bảng này chỉ là định hướng; nên cân nhắc runtime, thư viện tích hợp, tài liệu, kinh nghiệm của nhóm và yêu cầu vận hành.

| Framework | Đặc điểm khái quát | Thường phù hợp khi |
|---|---|---|
| **Axum** | Gắn chặt với Tokio và Tower; cấu trúc rõ, hệ sinh thái async phổ biến | Muốn học backend Rust với hệ Tokio |
| **Actix Web** | Framework trưởng thành, nhiều tính năng, hệ sinh thái riêng mạnh | Muốn xây dịch vụ web và cần framework giàu tính năng |
| **Rocket** | API hướng đến trải nghiệm viết ứng dụng thuận tiện, có nhiều cơ chế kiểm tra đầu vào | Ưu tiên sự tiện dụng và phong cách API của Rocket |
| **Poem** | Thiết kế modular, hỗ trợ xây API web và tích hợp OpenAPI | Muốn khám phá một lựa chọn modular khác |

## 12. Dự án mẫu: REST API quản lý công việc

API mẫu có thể bắt đầu với các thao tác:

| Phương thức | Đường dẫn | Ý nghĩa |
|---|---|---|
| `GET` | `/tasks` | Lấy danh sách |
| `GET` | `/tasks/{id}` | Lấy một công việc |
| `POST` | `/tasks` | Tạo công việc |
| `PATCH` | `/tasks/{id}` | Cập nhật |
| `DELETE` | `/tasks/{id}` | Xóa |

Phần model Rust cơ bản:

```rust
struct Task {
    id: u64,
    title: String,
    done: bool,
}

impl Task {
    fn mark_done(&mut self) {
        self.done = true;
    }
}

fn validate_title(title: &str) -> Result<(), &'static str> {
    if title.trim().is_empty() {
        Err("Tiêu đề không được để trống")
    } else {
        Ok(())
    }
}
```

Đây là model và kiểm tra đầu vào, chưa phải server hoàn chỉnh. Khi triển khai API, framework sẽ nhận request, chuyển JSON thành dữ liệu Rust, gọi logic ứng dụng rồi trả response JSON. Có thể bắt đầu bằng bộ nhớ trong; dữ liệu sẽ mất khi server khởi động lại. Sau đó nâng cấp repository sang SQLite hoặc PostgreSQL.

Một cấu trúc có thể phát triển dần:

```text
src/
  main.rs          khởi tạo ứng dụng
  routes.rs        ánh xạ HTTP route
  task.rs          kiểu dữ liệu và logic Task
  service.rs       logic nghiệp vụ
  repository.rs    đọc/ghi dữ liệu
```

Với ứng dụng thực tế, còn cần cân nhắc validation, cấu hình, logging, kiểm thử, xác thực người dùng và migrations. Những phần này nằm ngoài phạm vi API mẫu ban đầu.

## 13. Testing và chất lượng code

Rust hỗ trợ unit test trong cùng file với code và integration test trong thư mục `tests/`. Có thể dùng `cargo test` để chạy chúng. Nên kết hợp test với `cargo fmt` và `cargo clippy`; compiler giúp phát hiện nhiều lỗi, nhưng không thay thế kiểm thử hành vi, review hay kiểm tra yêu cầu sản phẩm.

## 14. Lộ trình học đề xuất

1. Cài Rust qua `rustup`; trên Windows, có thể cần bộ công cụ build C++ phù hợp với toolchain MSVC. Kiểm tra bằng `rustc --version` và `cargo --version`.
2. Học biến, hàm, điều kiện, `struct`, `enum`, `match`, `Vec` và `HashMap`.
3. Dành thời gian cho ownership, borrowing và lifetime; viết chương trình nhỏ để hiểu lỗi compiler.
4. Học `Option`, `Result`, `?`, generics, traits và modules.
5. Làm một CLI nhỏ, rồi viết test và tập dùng `cargo fmt`/`cargo clippy`.
6. Học async và runtime, sau đó thử REST API CRUD.
7. Khi cần lưu dữ liệu bền vững, thêm database; tiếp theo mới cân nhắc deployment, xác thực và vận hành.

## 15. Ưu điểm và đánh đổi

**Ưu điểm**

- Kiểm tra nhiều lỗi về bộ nhớ và truy cập đồng thời ngay lúc biên dịch.
- Hiệu năng cao, không cần garbage collector.
- Cargo và hệ thống kiểu hỗ trợ xây dựng, chia sẻ và kiểm thử dự án.

**Đánh đổi**

- Cần thời gian làm quen ownership, borrowing và lifetime.
- Một số tính năng hoặc thư viện có thể cần nhiều khái niệm Rust hơn so với ngôn ngữ cấp cao.
- Cần chọn runtime và framework phù hợp cho ứng dụng async/backend.

## Tóm tắt

Ownership là khái niệm cần ưu tiên nhất; Cargo là công cụ làm việc hằng ngày; `Result`/`Option` là cách xử lý trạng thái và lỗi phổ biến; còn async và framework web nên học sau khi đã quen với nền tảng Rust.
