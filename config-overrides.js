/* eslint-disable no-param-reassign */
const rewireReactHotLoader = require('react-app-rewire-hot-loader');
const path = require('path');

// Địa chỉ backend cho bản build. Trên Vercel đặt BACKEND_URL: không có tiền tố
// REACT_APP_ nên Vercel không cảnh báo lộ bí mật ra trình duyệt. Ở máy / CI vẫn
// dùng REACT_APP_API_URL (trong .env hoặc biến shell), và nó được ưu tiên nếu
// có cả hai. react-app-rewired đã nạp .env trước khi chạy file này, còn CRA chỉ
// lọc biến REACT_APP_* lúc dựng cấu hình webpack (sau đó), nên gán ở đây vẫn
// được đóng vào bundle. Dấu / cuối được bỏ trong src/configs/index.js.
if (!process.env.REACT_APP_API_URL && process.env.BACKEND_URL) {
  process.env.REACT_APP_API_URL = process.env.BACKEND_URL;
}

module.exports = function override(config, env) {
  config = rewireReactHotLoader(config, env);

  config.resolve.alias = {
    ...config.resolve.alias,
    'react-dom': '@hot-loader/react-dom',
    '@src': path.resolve(__dirname, 'src'),
  };

  return config;
};
