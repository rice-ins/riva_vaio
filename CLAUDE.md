# VAIO 2027

Frontend React dựng theo cấu trúc chuẩn của vbee-tts-crm. Code mới phải đặt đúng folder và theo đúng mẫu dưới đây.

## Stack và lệnh

CRA 4 + react-app-rewired (`config-overrides.js`), React 17, MUI v5 (emotion), Redux + redux-saga, react-router-dom v5, i18next, axios.

- Cài package: `npm i --force` (peer deps của CRA 4 xung đột, repo luôn dùng `--force`).
- Node 24 (`.nvmrc`, Dockerfile, CI cùng đọc phiên bản này). Webpack 4 của CRA 4 cần cờ `--openssl-legacy-provider` trên Node >= 17; cờ đã gắn sẵn trong script `start` / `build` của `package.json`, không cần tự export `NODE_OPTIONS`.
- Lint: Airbnb + Prettier (single quote, trailing comma, 80 cột). Husky pre-commit chạy eslint qua lint-staged. Kiểm tra: `npx eslint src --ext .js,.jsx`.

## Import

Import tuyệt đối qua alias `@src/...`. Alias khai báo ở 3 nơi: `config-overrides.js`, `jsconfig.json`, `.eslintrc.js`; đổi alias thì sửa cả 3. Import tương đối chỉ dùng trong cùng folder (`./index.style`, `./Sidebar`).

## Folder trong src/

| Folder | Chứa gì |
| --- | --- |
| `apis/` | Mỗi resource một file (`user.js`) export các hàm async gọi `api` (axios trong `apis/api.js`), đăng ký vào `apis/index.js`, gọi bằng `apis.user.getX()`. Path lấy từ `RESOURCE` trong `constants/index.js`. Response đã camelCase, dạng `{ status, result }`. |
| `assets/` | Ảnh, icon, logo; import trực tiếp vào component. |
| `components/` | Component dùng chung thế hệ cũ. |
| `new-components/` | Component design system mới; biến thể style tách vào `variants.js`. Component dùng chung mới viết ở đây. |
| `configs/` | `index.js` export biến môi trường (`process.env.REACT_APP_*`) và URL cố định. Chỉ đọc `process.env` ở đây. Địa chỉ backend là `REACT_APP_API_URL`; trên Vercel đặt `BACKEND_URL` thay thế (`config-overrides.js` chép sang lúc build). |
| `constants/` | Hằng số theo domain (`constants/<domain>.js`). `route.js` là map path; `index.js` chứa hằng dùng chung (`RESOURCE`, `LANGUAGE`). |
| `containers/` | Màn hình và khối chức năng có logic (redux, gọi api). Sub-component của container đặt cùng folder (`AdminLayout/Sidebar.jsx`). |
| `pages/` | Mỗi route một file `<Name>.jsx`, chỉ bọc container: `const Home = () => <HomeContainer />;` |
| `environments/` | `.env.dev`, `.env.test`, `.env.staging`, `.env.prod`. CI copy file tương ứng thành `.env` khi build. Biến mới phải thêm vào cả 4 file. |
| `errors/` | `code.js` (ERROR_CODE), `message.js` (code → key i18n), `NotiHandler.jsx` (snackbar từ state `noti`). |
| `hooks/` | `useXxx.js`, export default. |
| `languages/` | i18next, `locales/vi.json` + `locales/en.json`. `keySeparator` là `::` nên key là camelCase phẳng. Key mới thêm vào cả hai file. Key của trang admin nằm ở `locales/admin.vi.json` + `locales/admin.en.json` (gộp chung vào cùng namespace). |
| `redux/` | Mỗi module một folder `actions.js`, `reducer.js`, thêm `sagas.js` khi có side effect. |
| `router/` | `appRoutes.js` khai báo route; `index.jsx` render (tách route công khai và route admin, xem mục Guest và admin); `PrivateRoute` / `PublicRoute`. |
| `services/` | Logic nghiệp vụ thuần theo domain (tính toán, validate), không render UI. |
| `styles/` | `color.js` (COLOR), `config.js` (kích thước, BREAKPOINTS, shadow, font), `theme.js` (MUI theme). Màu luôn lấy từ `COLOR`. |
| `utils/` | Helper thuần, không phụ thuộc domain (date, string, localStorage). |

## Guest và admin

Người dùng chủ yếu là guest, không đăng nhập. Chỉ admin có tài khoản.

- Trang công khai (`isPrivate: false`): trang chủ, sổ tay, tra cứu (kèm SBD vòng 2 và yêu cầu chỉnh sửa thông tin), `/admin/login`, 404. Route có `layout: true` render trong `containers/PublicLayout` (header + footer chung); `nav: true` để hiện trên menu header. `/admin/login` render toàn trang.
- API: hợp đồng với backend nằm ở `../vaio-api/docs/API.md`. Guest gọi qua `apis.guest`, admin qua `apis.admin`.
- Captcha (Cloudflare Turnstile): nằm sẵn trong `new-components/PublicSbdForm`, bật / tắt và site key lấy từ `GET /public/config` (không có biến môi trường ở FE). `onSubmit(sbd, captchaToken, { auto })`; token dùng một lần nên form tự xin token mới sau mỗi lần gửi. API công khai mới cần captcha thì nhận `captchaToken` từ form này.
- Trang admin (`isPrivate: true`): path đặt dưới `/admin`, cần đăng nhập, render bên trong `containers/AdminLayout` (sidebar + nút đăng xuất). Chưa đăng nhập thì `PrivateRoute` chuyển về `/admin/login` kèm `state.from`; đăng nhập xong `PublicRoute` quay lại trang đó (mặc định `/admin`).
- Sidebar chỉ hiện route admin có `sidebar: true`.
- Đăng nhập: `actions.auth.login(email, password)` → saga gọi `apis.account.login` (POST `RESOURCE.LOGIN`, chờ `result.accessToken`), lấy `/me`, lưu token vào localStorage (`ACCESS_TOKEN_KEY`). Mở lại trang thì `router/index.jsx` verify token đã lưu. Đăng xuất: `actions.auth.logout()`.

## Brand

Trang này là trang con của https://iaio.vn, nên giao diện theo brand iaio ở chế độ sáng (chỉ có nền sáng, không có dark mode). Comment trong `styles/color.js` ghi tên biến CSS gốc của iaio.vn cho từng màu.

- Nút hành động chính: vàng `COLOR.primary` (#F6C146, `--cta` của iaio), chữ `COLOR.text`, bo tròn hẳn (`BUTTON_RADIUS`).
- Màu nhấn, focus: xanh `COLOR.secondary` (#1090D1). Link: `COLOR.link`.
- Chữ #333333, nền trang #F6F8FB, thẻ nền trắng bo `BORDER_RADIUS` (10px).
- Font: Manrope cho chữ thường, Lora cho tiêu đề (`HEADING_FONT_FAMILY`), nạp từ Google Fonts trong `public/index.html`.

## Component và container

Folder PascalCase gồm `index.jsx` + `index.style.js`:

- `index.style.js`: `export const StyledXxx = styled('div')` dạng template literal từ `@mui/material/styles`; màu từ `COLOR`, kích thước từ `styles/config`; class con kebab-case lồng bên trong (`.no-data-text`).
- `index.jsx`: arrow function component, `export default`; mọi text qua `const { t } = useTranslation();`.

## Thêm một trang

1. `constants/route.js`: thêm path.
2. `containers/<Name>/index.jsx` + `index.style.js`.
3. `pages/<Name>.jsx` bọc container.
4. `router/appRoutes.js`: thêm `{ name, path, component, icon, exact, restricted, isPrivate, sidebar }`. `name` là key i18n hiển thị ở sidebar; `isPrivate: true` là trang admin (cần đăng nhập, có sidebar, path dưới `/admin`); `sidebar: true` để hiện trên menu admin; `restricted` chuyển admin đã đăng nhập khỏi trang public đó (dùng cho trang đăng nhập).
5. Thêm key i18n vào `vi.json` và `en.json`.

## Thêm một redux module

1. `redux/<module>/actions.js`: `export const actionTypes = {...}`, các action creator, `export { ... }` ở cuối.
2. `reducer.js`: `export const initialState`, `export default` reducer dạng `switch`.
3. `sagas.js` (khi cần): `export default function* rootSaga() { yield all([takeEvery(...)]); }`, đăng ký trong `redux/saga.js`.
4. Đăng ký vào `redux/reducer.js` (cả `initialState`) và `redux/actions.js`.

Dùng: `dispatch(actions.<module>.xxx())`, `useSelector((state) => state.<module>)`.

## Thông báo

`dispatch(actions.noti.push({ severity: 'success', message: 'keyI18n' }))`, hoặc truyền `code` để map qua `errors/message.js`. `severity`: `error | success | warning | info`.
