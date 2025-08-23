import React, { useState } from 'react';
import styles from './VisaEntryOptionsRadio.module.css';
import PlusIcon from '../assets/plus-icon.svg';
import UploadIcon from '../assets/file upload states.svg';
import TrashIcon from '../assets/trash-red.svg';

export default function VisaEntryOptionsRadio() {
  const [entry, setEntry] = useState('single');
  const [holdingVisa, setHoldingVisa] = useState(null);
  const [country, setCountry] = useState('United State (Zone B)');
  const [visaType, setVisaType] = useState('Business');
  const [entries, setEntries] = useState('Single');
  const [validFrom, setValidFrom] = useState('24-May-2025');
  const [validTo, setValidTo] = useState('30-Jun-2025');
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
        }) + ' ' + new Date().toLocaleTimeString('en-GB', { 
          hour: '2-digit', 
          minute: '2-digit',
          hour12: true 
        })
      });
    }
  };

  const handleDeleteFile = () => {
    setUploadedFile(null);
  };

  return (
    <div className={styles.container} aria-label="No of Entry">
      <div className={styles.group}>
        <div className={styles.groupLabel}>No of Entry</div><br />
        <div className={styles.options}>
          <label className={styles.radio}>
            <input
              type="radio"
              name="entry"
              value="single"
              checked={entry === 'single'}
              onChange={() => setEntry('single')}
            />
            <span className={styles.radioText}>Single</span>
          </label>

          <label className={styles.radio}>
            <input
              type="radio"
              name="entry"
              value="multiple"
              checked={entry === 'multiple'}
              onChange={() => setEntry('multiple')}
            />
            <span className={styles.radioTextMuted}>Multiple (5 years Validity)</span>
          </label>
        </div>
      </div>

      <div className={styles.group}>
        <div className={styles.groupLabel}>Are you Holding any Valid Visa</div><br />
        <div className={styles.options}>
          <label className={styles.radio}>
            <input
              type="radio"
              name="holdingVisa"
              value="yes"
              checked={holdingVisa === true}
              onChange={() => setHoldingVisa(true)}
            />
            <span className={styles.radioText}>Yes</span>
          </label>

          <label className={styles.radio}>
            <input
              type="radio"
              name="holdingVisa"
              value="no"
              checked={holdingVisa === false}
              onChange={() => setHoldingVisa(false)}
            />
            <span className={styles.radioTextMuted}>No</span>
          </label>
        </div>
      </div>

  

      {/* Visa Information (Korea Requirements) Section */}
      <div className={styles.visaInfoSection}>
        
       
        <div className={styles.formGrid}>
          <div className={styles.formRow}>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>Country <span className={styles.required}>*</span></label>
              <select 
                className={styles.dropdown}
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              >
                <option value="United State (Zone A)">United State (Zone A)</option>
                <option value="Other Country">Other Country</option>
              </select>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>Visa Type <span className={styles.required}>*</span></label>
              <select 
                className={styles.dropdown}
                value={visaType}
                onChange={(e) => setVisaType(e.target.value)}
              >
                <option value="Business">Business</option>
                <option value="Tourist">Tourist</option>
                <option value="Student">Student</option>
              </select>
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>Entries <span className={styles.required}>*</span></label>
              <select 
                className={styles.dropdown}
                value={entries}
                onChange={(e) => setEntries(e.target.value)}
              >
                <option value="Single">Single</option>
                <option value="Multiple">Multiple</option>
              </select>
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formField}>
              <label className={styles.fieldLabel}>Valid From <span className={styles.required}>*</span></label>
              <input 
                type="text"
                className={styles.dateInput}
                value={validFrom}
                onChange={(e) => setValidFrom(e.target.value)}
                placeholder="24-May-2025"
              />
            </div>

            <div className={styles.formField}>
              <label className={styles.fieldLabel}>Valid To <span className={styles.required}>*</span></label>
              <input 
                type="text"
                className={styles.dateInput}
                value={validTo}
                onChange={(e) => setValidTo(e.target.value)}
                placeholder="30-Jun-2025"
              />
            </div>

            <div className={styles.formField}>
              <div className={styles.addButtonContainer}>
                <button className={styles.addButton}>
                  <img src={PlusIcon} alt="Plus" className={styles.plusIcon} />
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Country Table */}
        
      </div>

      {/* Attachment Section */}
      
    </div>
  );
}
