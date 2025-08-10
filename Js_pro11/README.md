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
git checkout -b ten_branch_moi
# Đổi tên branch hiện tại
git branch -m ten_cu ten_moi

git checkout -b <tên-branch>

# 1. Đổi tên branch ở local
git branch -m ten_cu ten_moi

# 2. Xóa branch cũ trên GitHub
git push origin --delete ten_cu

# 3. Push branch mới lên GitHub
git push -u origin ten_moi

git checkout master      # chuyển sang master
git merge feature-login  # gộp code từ nhánh feature-login vào master

git restore --source=master path/to/file = git checkout master -- path/to/file

git restore Js_pro11/README.md
