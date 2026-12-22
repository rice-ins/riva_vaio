import ROUTE from '@src/constants/route';

const CHECK_STATE = {
  DONE: 'done',
  TODO: 'todo',
  ATTENTION: 'attention',
};

const state = (done, attention) => {
  if (done) return CHECK_STATE.DONE;
  return attention ? CHECK_STATE.ATTENTION : CHECK_STATE.TODO;
};

// Danh sách "việc cần làm" theo đúng thứ tự nghiệp vụ, suy ra từ thống kê và
// cấu hình. ATTENTION = đang chặn bước sau hoặc có người đang chờ.
const buildChecklist = (stats, settings) => {
  const { pending = 0 } = stats.editRequests || {};
  const hasCandidates = stats.candidates > 0;
  const hasQualified = stats.round2Qualified > 0;
  const hasPrefix = !!settings.sbdPrefix;
  const values = {
    candidates: stats.candidates || 0,
    qualified: stats.round2Qualified || 0,
    certificates: stats.certificates || 0,
    stale: stats.certificatesStale || 0,
    pending,
    prefix: settings.sbdPrefix,
  };

  return [
    {
      key: 'candidates',
      state: state(hasCandidates, true),
      to: ROUTE.ADMIN_CANDIDATES,
    },
    {
      // Đưa thí sinh vào vòng 2 là cấp SBD ngay, nên phải có mã trước.
      key: 'prefix',
      state: state(hasPrefix, hasCandidates),
      to: ROUTE.ADMIN_SETTINGS,
    },
    {
      key: 'round2',
      state: state(hasQualified, hasCandidates),
      to: ROUTE.ADMIN_CANDIDATES,
    },
    {
      key: 'certificates',
      state: state(hasCandidates && stats.certificates >= stats.candidates),
      // Chưa đủ thì mở thẳng danh sách thí sinh chưa có chứng chỉ.
      to:
        hasCandidates && stats.certificates >= stats.candidates
          ? ROUTE.ADMIN_CERTIFICATES
          : `${ROUTE.ADMIN_CERTIFICATES}?hasCertificate=false`,
    },
    {
      // Thí sinh bị sửa thông tin sau khi tạo giấy: vẫn đang tải giấy cũ.
      key: 'certificatesStale',
      state: state(!stats.certificatesStale, true),
      to: `${ROUTE.ADMIN_CERTIFICATES}?certificateStale=true`,
    },
    {
      key: 'handbook',
      state: state(!!settings.handbook),
      to: ROUTE.ADMIN_SETTINGS,
    },
    {
      key: 'publish',
      state: state(settings.lookupOpen && settings.round1ResultPublished),
      to: ROUTE.ADMIN_SETTINGS,
    },
    {
      // Đã có file chứng chỉ mà chưa cho tải: thí sinh tra cứu vẫn không tải
      // được. Chưa có file nào thì chỉ là việc chưa làm.
      key: 'certificateDownload',
      state: state(
        settings.certificateDownloadOpen,
        stats.certificates > 0 && settings.lookupOpen,
      ),
      to: ROUTE.ADMIN_SETTINGS,
    },
    {
      key: 'pending',
      state: state(pending === 0, true),
      to: `${ROUTE.ADMIN_EDIT_REQUESTS}?status=pending`,
    },
  ].map((item) => ({ ...item, values }));
};

export { CHECK_STATE, buildChecklist };
