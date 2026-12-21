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

const getRegistrations = (params) =>
  api({
    method: 'GET',
    url: RESOURCE.ADMIN_REGISTRATIONS,
    params: cleanParams(params),
  });

const exportRegistrations = (params) =>
  api({
    method: 'GET',
    url: `${RESOURCE.ADMIN_REGISTRATIONS}/export`,
    params: cleanParams(params),
    responseType: 'blob',
    timeout: UPLOAD_TIMEOUT,
  });

const approveRegistrations = (ids) =>
  api({
    method: 'POST',
    url: `${RESOURCE.ADMIN_REGISTRATIONS}/approve`,
    data: { ids },
  });

const rejectRegistration = (id, reason) =>
  api({
    method: 'POST',
    url: `${RESOURCE.ADMIN_REGISTRATIONS}/${id}/reject`,
    data: { reason },
  });

const uploadCertificates = (files, onUploadProgress) =>
  api({
    method: 'POST',
    url: RESOURCE.ADMIN_CERTIFICATES,
    data: fileForm('files', files),
    timeout: UPLOAD_TIMEOUT,
    onUploadProgress,
  });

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
  getRegistrations,
  exportRegistrations,
  approveRegistrations,
  rejectRegistration,
  uploadCertificates,
  downloadCertificate,
  deleteCertificate,
  uploadHandbook,
  deleteHandbook,
};
