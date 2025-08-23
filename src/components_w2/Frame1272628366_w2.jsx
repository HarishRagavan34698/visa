import React, { useState } from 'react';
import styles from './Frame1272628366.module.css';
import DocPdf from '../assets/doc-pdf-48.svg';
import DownloadIcon from '../assets/download-28.svg';
import PlusIcon from '../assets/plus-icon.svg';
import UploadIcon from '../assets/file upload states.svg';
import TrashIcon from '../assets/trash-red.svg';

const Frame1272628366_w2 = ({
  fileName = 'Flight Tickets.pdf',
  datetime = '23-Aug-2025 | 12:54pm',
  size = '1.5MB',
  onDownload,
}) => {
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(1) + 'MB',
        date: new Date().toLocaleDateString('en-GB', { 
          day: '2-digit', 
          month: 'short', 
          year: 'numeric' 
        }) + ' | ' + new Date().toLocaleTimeString('en-GB', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        })
      });
    }
  };

  return (
    <div className={styles.attachmentSection}>
        <h3 className={styles.attachmentTitle}>Attachment</h3>
        
        <div className={styles.attachmentContainer}>
          {/* Upload Area */}
          <div className={styles.uploadContainer}>
            <div className={styles.uploadArea}>
              <img src={UploadIcon} alt="Upload" className={styles.uploadIcon} />
              <div className={styles.uploadText}>
                <span className={styles.chooseFileText}>Choose a File</span>
                <span className={styles.formatText}>PDF format • Max. 3MB</span>
              </div>
            </div>
            <input
              type="file"
              id="fileUpload"
              className={styles.hiddenFileInput}
              accept=".pdf"
              onChange={handleFileUpload}
            />
            <label htmlFor="fileUpload" className={styles.attachButton}>
              Attach
            </label>
          </div>

          {/* Existing Flight Tickets PDF */}
          <div className={styles.existingFileContainer}>
            <div className={styles.card} role="group" aria-label="Attachment">
      <div className={styles.fileType}>
        <img src={DocPdf} width={48} height={48} alt="pdf" />
      </div>
      <div className={styles.content}>
        <div className={styles.filename}>{fileName}</div>
        <div className={styles.meta}>
          <span>{datetime}</span>
          <span className={styles.dot} />
          <span className={styles.size}>{size}</span>
        </div>
      </div>
      <div className={styles.download}>
        <img
          src={DownloadIcon}
          width={28}
          height={28}
          alt="download"
          onClick={onDownload}
          style={{ cursor: 'pointer' }}
        />
      </div>
            </div>
          </div>
        </div>
    </div>
  );
};

export default Frame1272628366_w2;
