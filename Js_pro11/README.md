Các lệnh Git cơ bản:

1. git init: Khởi tạo một repository Git mới trong thư mục hiện tại, tạo thư mục .git để theo dõi thay đổi.
   Ví dụ: git init

2. git clone: Sao chép (clone) một repository từ remote (ví dụ GitHub) về máy.
   Ví dụ: git clone https://github.com/username/project.git

3. git pull: Lấy dữ liệu mới nhất từ remote và tự động merge vào branch hiện tại.
   Ví dụ: git pull

4. git add và git add .:
   - git add <tên_file> → Thêm 1 file cụ thể vào staging area.
   - git add . → Thêm tất cả file mới hoặc đã thay đổi vào staging.
   Ví dụ: git add index.html hoặc git add .

5. git commit: Lưu (commit) các thay đổi trong staging area vào lịch sử Git, kèm theo thông điệp.
   Ví dụ: git commit -m "Mô tả thay đổi"

6. git push: Gửi các commit từ máy của bạn lên remote repository.
   Ví dụ: git push

7. git log: Hiển thị lịch sử commit của repository.
   Ví dụ: git log

8. git log --decorate --graph --oneline: Hiển thị lịch sử commit ngắn gọn kèm nhãn branch/tag và sơ đồ nhánh.
   Ví dụ: git log --decorate --graph --oneline

Quy trình thường dùng:
git pull
git add .
git commit -m "Thông điệp"
git push
