// Đọc lỗi của axios theo hợp đồng API:
// { status: 0, code, errorCode, message (tiếng Việt), result? }.
const getApiError = (error) => {
  const response = (error && error.response) || null;
  const data = (response && response.data) || {};
  return {
    status: response ? response.status : null,
    errorCode: data.errorCode || null,
    message: typeof data.message === 'string' ? data.message : '',
    result: data.result || null,
    network: !response,
  };
};

export { getApiError };
