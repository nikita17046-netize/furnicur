import React, { useState } from 'react';

const CatalogueModal = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Fake API call to send email or trigger download
    setTimeout(() => {
      // Create a fake PDF blob and trigger download
      const element = document.createElement("a");
      const file = new Blob(["Catalogue PDF Content"], {type: 'application/pdf'});
      element.href = URL.createObjectURL(file);
      element.download = "Rannade_Buildmart_Catalogue.pdf";
      document.body.appendChild(element); // Required for this to work in FireFox
      element.click();
      
      // Reset and close after a short delay
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
      }, 1500);
    }, 1000);
  };

  return (
    <div className="modal-overlay" style={{ display: 'flex' }}>
      <div className="modal-box">
        <button className="modal-close" onClick={() => { setIsSubmitted(false); onClose(); }}>&#10005;</button>
        <div className="modal-logo">RANNADE</div>
        
        {!isSubmitted ? (
          <>
            <h2 className="modal-title">Get Our Catalogue</h2>
            <p className="modal-sub">Enter your details to instantly download the full product catalogue and price list.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="you@example.com" required />
              </div>
              <button type="submit" className="modal-btn">DOWNLOAD PDF</button>
            </form>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0' }}>
            <h2 className="modal-title" style={{ color: '#d4af37' }}>Thank You!</h2>
            <p className="modal-sub">Your catalogue is downloading...</p>
            <svg style={{ margin: '2rem auto' }} width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogueModal;
