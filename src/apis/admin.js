// API trang quản trị. Hợp đồng: vaio-api/docs/API.md, mục "Admin".
import { RESOURCE } from '@src/constants';
import api from './api';

// Upload file lớn / nhiều file: bỏ timeout mặc định 60 giây.
const UPLOAD_TIMEOUT = 0;

// Bỏ các tham số rỗng để không gửi `region=` hay `search=` lên server.
const cleanParams = (params = {}) =>
  Object.keys(params).reduce((acc, key) => {
    const value = params[key];
    if (value === '' || value === null || value === undefined) return acc;
    return { ...acc, [key]: value };
  }, {});

const fileForm = (field, files) => {
  const formData = new FormData();
  [].concat(files).forEach((file) => formData.append(field, file));
  return formData;
};

const getStats = () => api({ method: 'GET', url: RESOURCE.ADMIN_STATS });

const getSettings = () => api({ method: 'GET', url: RESOURCE.ADMIN_SETTINGS });

const updateSettings = (data) =>
  api({ method: 'PUT', url: RESOURCE.ADMIN_SETTINGS, data });

const importCandidates = (file, { dryRun }) =>
  api({
    method: 'POST',
    url: `${RESOURCE.ADMIN_CANDIDATES}/import`,
    params: { dryRun },
    data: fileForm('file', file),
    timeout: UPLOAD_TIMEOUT,
  });

const importRound2 = (file, { dryRun, replace }) =>
  api({
    method: 'POST',
    url: `${RESOURCE.ADMIN_ROUND2}/import`,
    params: { dryRun, replace },
    data: fileForm('file', file),
    timeout: UPLOAD_TIMEOUT,
  });

const getCandidates = (params) =>
  api({
    method: 'GET',
    url: RESOURCE.ADMIN_CANDIDATES,
    params: cleanParams(params),
  });

const exportCandidates = (params) =>
  api({
    method: 'GET',
    url: `${RESOURCE.ADMIN_CANDIDATES}/export`,
    params: cleanParams(params),
    responseType: 'blob',
    timeout: UPLOAD_TIMEOUT,
  });

const updateCandidate = (id, data) =>
  api({ method: 'PATCH', url: `${RESOURCE.ADMIN_CANDIDATES}/${id}`, data });

const deleteCandidate = (id) =>
  api({ method: 'DELETE', url: `${RESOURCE.ADMIN_CANDIDATES}/${id}` });

const getEditRequests = (params) =>
  api({
    method: 'GET',
    url: RESOURCE.ADMIN_EDIT_REQUESTS,
    params: cleanParams(params),
  });

const approveEditRequest = (id) =>
  api({
    method: 'POST',
    url: `${RESOURCE.ADMIN_EDIT_REQUESTS}/${id}/approve`,
  });

const rejectEditRequest = (id, reason) =>
  api({
    method: 'POST',
    url: `${RESOURCE.ADMIN_EDIT_REQUESTS}/${id}/reject`,
    data: { reason },
  });

// candidates: các thí sinh đúng như lúc tạo giấy. Server so với thông tin hiện
// tại: ai bị sửa trong lúc tạo thì giấy vẫn được đánh dấu cần tạo lại.
const uploadCertificates = (files, candidates) => {
  const data = fileForm('files', files);
  data.append(
    'printed',
    JSON.stringify(
      candidates.reduce(
        (acc, { sbd, fullName, grade, school }) => ({
          ...acc,
          [sbd]: { fullName, grade, school },
        }),
        {},
      ),
    ),
  );
  return api({
    method: 'POST',
    url: RESOURCE.ADMIN_CERTIFICATES,
    data,
    timeout: UPLOAD_TIMEOUT,
  });
};

const downloadCertificate = (candidateId) =>
  api({
    method: 'GET',
    url: `${RESOURCE.ADMIN_CERTIFICATES}/${candidateId}`,
    responseType: 'blob',
    timeout: UPLOAD_TIMEOUT,
  });

const deleteCertificate = (candidateId) =>
  api({
    method: 'DELETE',
    url: `${RESOURCE.ADMIN_CERTIFICATES}/${candidateId}`,
  });

const uploadHandbook = (file, onUploadProgress) =>
  api({
    method: 'POST',
    url: RESOURCE.ADMIN_HANDBOOK,
    data: fileForm('file', file),
    timeout: UPLOAD_TIMEOUT,
    onUploadProgress,
  });

const deleteHandbook = () =>
  api({ method: 'DELETE', url: RESOURCE.ADMIN_HANDBOOK });

export {
  getStats,
  getSettings,
  updateSettings,
  importCandidates,
  importRound2,
  getCandidates,
  exportCandidates,
  updateCandidate,
  deleteCandidate,
  getEditRequests,
  approveEditRequest,
  rejectEditRequest,
  uploadCertificates,
  downloadCertificate,
  deleteCertificate,
  uploadHandbook,
  deleteHandbook,
};
