# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

React_1/
│
├── node_modules/              # Thư viện đã cài bằng npm (rất nặng, có thể xoá rồi cài lại)
│
├── public/                    # Nơi chứa file tĩnh (ảnh, favicon, v.v.)
│   └── vite.svg
│
├── src/                       # Thư mục code chính của bạn
│   ├── assets/                 # Tài nguyên tĩnh (ảnh, css) dùng trong code
│   │   └── react.svg
│   ├── App.css                 # CSS cho App
│   ├── App.jsx                 # Component App chính (JSX)
│   ├── index.css               # CSS chung toàn app
│   └── main.jsx                # Điểm vào của app (render React)
│
├── .gitignore                  # Bỏ qua file/thư mục khi dùng git
├── index.html                  # File HTML gốc
├── package.json                # Thông tin dự án + danh sách dependencies
├── package-lock.json           # File lock phiên bản npm
├── vite.config.js              # Cấu hình cho Vite
└── README.md                   # Mô tả dự án
