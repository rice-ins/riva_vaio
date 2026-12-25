import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Checkbox,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
} from '@mui/material';
import { FileDownloadOutlined as ExportIcon } from '@mui/icons-material';
import AdminButton from '@src/new-components/AdminButton';
import { StyledCandidateExportDialog } from './index.style';

// Các cột của file xuất, theo đúng thứ tự trong file. `name` là tên gửi lên
// server qua tham số `fields` (GET /admin/candidates/export).
const EXPORT_FIELDS = [
  { name: 'region', label: 'adminFieldRegion' },
  { name: 'sbd', label: 'adminFieldSbd' },
  { name: 'fullName', label: 'adminFieldFullName' },
  { name: 'dob', label: 'adminFieldDob' },
  { name: 'grade', label: 'adminFieldGrade' },
  { name: 'school', label: 'adminFieldSchool' },
  { name: 'province', label: 'adminFieldProvince' },
  { name: 'parentName', label: 'adminFieldParentName' },
  { name: 'phone', label: 'adminFieldPhone' },
  { name: 'email', label: 'adminFieldEmail' },
  { name: 'round2Qualified', label: 'adminColRound2' },
  { name: 'certificate', label: 'adminColCertificate' },
  { name: 'sbd2', label: 'adminFieldSbd2' },
];

const ALL_FIELDS = EXPORT_FIELDS.map(({ name }) => name);

// Chọn trường thông tin cần xuất ra file Excel. Lựa chọn được giữ lại cho lần
// xuất sau (đến khi rời trang). `onExport(fields)`: chọn đủ thì `fields` là
// null, server xuất toàn bộ cột.
const CandidateExportDialog = ({ open, total, loading, onExport, onClose }) => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(ALL_FIELDS);

  const allSelected = selected.length === ALL_FIELDS.length;

  const handleClose = () => {
    if (!loading) onClose();
  };

  const handleToggle = (name) =>
    setSelected(
      selected.includes(name)
        ? selected.filter((item) => item !== name)
        : ALL_FIELDS.filter((item) => item === name || selected.includes(item)),
    );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (selected.length) onExport(allSelected ? null : selected);
  };

  return (
    <StyledCandidateExportDialog
      open={open}
      onClose={handleClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="candidate-export-dialog-title"
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle id="candidate-export-dialog-title">
          {t('adminExportDialogTitle')}
        </DialogTitle>
        <DialogContent>
          <p className="export-text">{t('adminExportDialogText', { total })}</p>
          <FormControlLabel
            className="export-all"
            label={t('adminExportSelectAll')}
            control={
              <Checkbox
                size="small"
                checked={allSelected}
                indeterminate={!allSelected && selected.length > 0}
                disabled={loading}
                onChange={() => setSelected(allSelected ? [] : ALL_FIELDS)}
              />
            }
          />
          <div className="export-fields">
            {EXPORT_FIELDS.map(({ name, label }) => (
              <FormControlLabel
                key={name}
                label={t(label)}
                control={
                  <Checkbox
                    size="small"
                    checked={selected.includes(name)}
                    disabled={loading}
                    onChange={() => handleToggle(name)}
                  />
                }
              />
            ))}
          </div>
          <p className="export-hint" role="status">
            {selected.length === 0 && t('adminExportNoField')}
          </p>
        </DialogContent>
        <DialogActions>
          <AdminButton variant="text" onClick={handleClose} disabled={loading}>
            {t('adminCancel')}
          </AdminButton>
          <AdminButton
            type="submit"
            startIcon={<ExportIcon />}
            loading={loading}
            disabled={selected.length === 0}
          >
            {t('adminExportConfirm')}
          </AdminButton>
        </DialogActions>
      </form>
    </StyledCandidateExportDialog>
  );
};

export default CandidateExportDialog;
