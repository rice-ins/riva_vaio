import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  DriveFileRenameOutlineRounded,
  HourglassTopRounded,
} from '@mui/icons-material';
import Button from '@src/new-components/Button';
import PublicNotice from '@src/new-components/PublicNotice';
import { EDIT_REQUEST_STATUS } from '@src/services/guest';
import { isoToDisplayDateTime } from '@src/utils/date';
import EditRequestForm from './EditRequestForm';

// Nút "Yêu cầu chỉnh sửa thông tin" và trạng thái yêu cầu gần nhất. Mỗi thí
// sinh chỉ có một yêu cầu chờ xử lý, nên đang chờ thì không hiện nút.
const EditRequest = ({ candidate, onSubmitted }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { editRequest } = candidate;
  const status = editRequest && editRequest.status;

  const handleSubmitted = (result) => {
    setOpen(false);
    onSubmitted(result);
  };

  if (status === EDIT_REQUEST_STATUS.PENDING)
    return (
      <PublicNotice
        tone="info"
        role="status"
        icon={HourglassTopRounded}
        title={t('editPendingTitle')}
        className="edit-request"
      >
        <p>{t('editPendingText')}</p>
        {editRequest.createdAt && (
          <p>
            {t('editSentAt', {
              time: isoToDisplayDateTime(editRequest.createdAt),
            })}
          </p>
        )}
      </PublicNotice>
    );

  if (open)
    return (
      <div className="edit-request">
        <EditRequestForm
          candidate={candidate}
          onCancel={() => setOpen(false)}
          onSubmitted={handleSubmitted}
        />
      </div>
    );

  return (
    <>
      {status === EDIT_REQUEST_STATUS.APPROVED && (
        <PublicNotice
          tone="success"
          title={t('editApprovedTitle')}
          className="edit-request"
        >
          <p>{t('editApprovedText')}</p>
        </PublicNotice>
      )}
      {status === EDIT_REQUEST_STATUS.REJECTED && (
        <PublicNotice
          tone="error"
          title={t('editRejectedTitle')}
          className="edit-request"
        >
          <p>
            <strong>{t('editRejectReasonLabel')}</strong>{' '}
            {editRequest.rejectReason || t('editRejectReasonEmpty')}
          </p>
        </PublicNotice>
      )}
      <div className="edit-request edit-prompt">
        <p className="edit-prompt-text">{t('editPromptText')}</p>
        <Button
          variant="outlined"
          startIcon={<DriveFileRenameOutlineRounded />}
          onClick={() => setOpen(true)}
        >
          {t('editRequestTitle')}
        </Button>
      </div>
    </>
  );
};

export default EditRequest;
