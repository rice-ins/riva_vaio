import React, { useRef, useState } from 'react';
import { CloudUploadOutlined as UploadIcon } from '@mui/icons-material';
import { StyledAdminFileDropzone } from './index.style';

// Vùng chọn file: kéo thả hoặc bấm / Enter / Space để mở hộp chọn file.
// Kéo thả chỉ là lối tắt, luôn dùng được bằng chuột và bàn phím.
const AdminFileDropzone = ({
  accept,
  multiple = false,
  disabled = false,
  title,
  hint,
  compact = false,
  onFiles,
}) => {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  const openPicker = () => {
    if (!disabled && inputRef.current) inputRef.current.click();
  };

  const emit = (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    onFiles(multiple ? files : files.slice(0, 1));
  };

  const handleChange = (event) => {
    emit(event.target.files);
    // Cho phép chọn lại đúng file vừa chọn.
    // eslint-disable-next-line no-param-reassign
    event.target.value = '';
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPicker();
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    if (!disabled) setDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    if (!disabled) emit(event.dataTransfer.files);
  };

  return (
    <StyledAdminFileDropzone
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      dragging={dragging}
      disabled={disabled}
      compact={compact}
      onClick={openPicker}
      onKeyDown={handleKeyDown}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        className="dropzone-input"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        tabIndex={-1}
        onChange={handleChange}
      />
      <UploadIcon className="dropzone-icon" aria-hidden="true" />
      <div className="dropzone-title">{title}</div>
      {hint && <div className="dropzone-hint">{hint}</div>}
    </StyledAdminFileDropzone>
  );
};

export default AdminFileDropzone;
