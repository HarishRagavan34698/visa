import React, { useState } from 'react';
import styles from './NewVisaDetailsSection.module.css';

const NewVisaDetailsSection = () => {
  const [date, setDate] = useState('2025-05-24');
  const [visaObtained, setVisaObtained] = useState('yes');
  const [comment, setComment] = useState('');

  const handleCommentChange = (e) => {
    if (e.target.value.length <= 500) {
      setComment(e.target.value);
    }
  };

  const handleSubmit = () => {
    console.log('Visa details submitted:', {
      date,
      visaObtained,
      comment
    });
    // Add your submit logic here
  };

  return (
    <div>
  

      {/* Comment Section */}
      <div className={styles.commentSection}>
        <h3 className={styles.commentHeader}>Comment Max 500 Chars!</h3>
        
        <div className={styles.commentForm}>
          <textarea
            className={styles.commentInput}
            placeholder="XXX XX XXX XXX"
            value={comment}
            onChange={handleCommentChange}
            maxLength={500}
          />
          
          <button className={styles.submitButton} onClick={handleSubmit}>
            Submit
          </button>
        </div>

        
      </div>
    </div>
  );
};

export default NewVisaDetailsSection;
