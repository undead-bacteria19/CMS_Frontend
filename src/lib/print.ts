// Print utilities for various document types

export const printInvoice = (invoiceData: any) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Invoice ${invoiceData.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .header { text-align: center; margin-bottom: 30px; }
          .invoice-info { margin-bottom: 20px; }
          .invoice-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .invoice-table th, .invoice-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          .invoice-table th { background-color: #f4f4f4; }
          .total { text-align: right; font-size: 18px; font-weight: bold; margin-top: 20px; }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>ClinicMS</h1>
          <h2>Invoice</h2>
        </div>
        <div class="invoice-info">
          <p><strong>Invoice Number:</strong> ${invoiceData.id}</p>
          <p><strong>Patient:</strong> ${invoiceData.patient}</p>
          <p><strong>Date:</strong> ${invoiceData.date}</p>
          <p><strong>Status:</strong> ${invoiceData.status}</p>
        </div>
        <table class="invoice-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Medical Services</td>
              <td>${invoiceData.amount}</td>
            </tr>
          </tbody>
        </table>
        <div class="total">
          Total: ${invoiceData.amount}
        </div>
        <button onclick="window.print()" style="margin-top: 20px; padding: 10px 20px;">Print Invoice</button>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};

export const printLabResult = (labData: any) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Lab Result ${labData.id}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
          .lab-info { margin-bottom: 20px; }
          .lab-info p { margin: 5px 0; }
          .results-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          .results-table th, .results-table td { border: 1px solid #ddd; padding: 10px; text-align: left; }
          .results-table th { background-color: #f4f4f4; }
          .footer { margin-top: 30px; padding-top: 10px; border-top: 1px solid #ddd; font-size: 12px; }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>ClinicMS Laboratory</h1>
          <h2>Laboratory Result Report</h2>
        </div>
        <div class="lab-info">
          <p><strong>Test ID:</strong> ${labData.id}</p>
          <p><strong>Patient:</strong> ${labData.patient}</p>
          <p><strong>Test Name:</strong> ${labData.testName}</p>
          <p><strong>Date Collected:</strong> ${labData.date}</p>
          <p><strong>Status:</strong> ${labData.status}</p>
        </div>
        <table class="results-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Result</th>
              <th>Reference Range</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${labData.testName}</td>
              <td>Within Normal Range</td>
              <td>Normal</td>
            </tr>
          </tbody>
        </table>
        <div class="footer">
          <p>This report is confidential and intended for the patient and their healthcare provider only.</p>
        </div>
        <button onclick="window.print()" style="margin-top: 20px; padding: 10px 20px;">Print Report</button>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};

export const printPatientRecord = (patientData: any) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Patient Record - ${patientData.name}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #333; padding-bottom: 10px; }
          .patient-section { margin-bottom: 25px; }
          .patient-section h3 { background-color: #f4f4f4; padding: 10px; margin-bottom: 10px; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
          .info-item { margin-bottom: 8px; }
          .info-item strong { display: inline-block; width: 150px; }
          @media print {
            body { padding: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>ClinicMS</h1>
          <h2>Patient Medical Record</h2>
        </div>
        
        <div class="patient-section">
          <h3>Patient Information</h3>
          <div class="info-grid">
            <div class="info-item"><strong>MRN:</strong> ${patientData.mrn}</div>
            <div class="info-item"><strong>Name:</strong> ${patientData.name}</div>
            <div class="info-item"><strong>Date of Birth:</strong> ${patientData.dob}</div>
            <div class="info-item"><strong>Phone:</strong> ${patientData.phone}</div>
            <div class="info-item"><strong>Status:</strong> ${patientData.status}</div>
            <div class="info-item"><strong>Last Visit:</strong> ${patientData.lastVisit}</div>
          </div>
        </div>
        
        <div class="patient-section">
          <h3>Medical History</h3>
          <p>Complete medical history available in the patient's electronic health record.</p>
        </div>
        
        <button onclick="window.print()" style="margin-top: 20px; padding: 10px 20px;">Print Record</button>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};
