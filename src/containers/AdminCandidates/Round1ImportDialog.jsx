import React from 'react';
import { useTranslation } from 'react-i18next';
import apis from '@src/apis';
import AdminImportDialog from '@src/new-components/AdminImportDialog';

// Dòng tiêu đề bắt buộc của file Excel (API.md, "Import danh sách vòng 1").
// Đây là tên cột trong file của admin nên không dịch.
const HEADERS = [
  { name: 'Khu vực' },
  { name: 'SBD', required: true },
  { name: 'Họ tên', required: true },
  { name: 'Ngày sinh' },
  { name: 'Khối' },
  { name: 'Trường' },
  { name: 'Tỉnh/TP (ĐK)' },
  { name: 'Phụ huynh' },
  { name: 'Số điện thoại' },
  { name: 'Email' },
];

const request = (file, dryRun) => apis.admin.importCandidates(file, { dryRun });

const Round1ImportDialog = ({ open, onClose, onImported }) => {
  const { t } = useTranslation();

  const getSummary = (result) => [
    { label: t('adminImportTotal'), value: result.total },
    {
      label: t('adminImportToInsert'),
      value: result.toInsert,
      tone: result.toInsert ? 'success' : 'neutral',
    },
    { label: t('adminImportToUpdate'), value: result.toUpdate },
    {
      label: t('adminImportErrorCount'),
      value: (result.errors || []).length,
      tone: (result.errors || []).length ? 'error' : 'neutral',
    },
  ];

  return (
    <AdminImportDialog
      open={open}
      title={t('adminImportRound1Title')}
      confirmLabel={t('adminImportRound1Confirm')}
      confirmNote={t('adminImportRound1Ready')}
      successText={t('adminImportRound1Done')}
      request={request}
      getSummary={getSummary}
      onImported={onImported}
      onClose={onClose}
      guide={
        <div className="import-guide">
          <p>{t('adminImportRound1Guide')}</p>
          <div className="import-headers">
            {HEADERS.map(({ name, required }) => (
              <span
                key={name}
                className={required ? 'import-header-required' : ''}
              >
                {name}
              </span>
            ))}
          </div>
          <ul>
            <li>{t('adminImportRound1Rule1')}</li>
            <li>{t('adminImportRound1Rule2')}</li>
            <li>{t('adminImportRound1Rule3')}</li>
          </ul>
        </div>
      }
    />
  );
};

export default Round1ImportDialog;
