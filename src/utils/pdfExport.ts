import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportToPDF = async (
  elementId: string,
  fileName: string = 'dashboard-export.pdf'
): Promise<void> => {
  const element = document.getElementById(elementId);
  
  if (!element) {
    alert('Unable to find content to export');
    return;
  }

  try {
    // Show loading state
    const originalCursor = document.body.style.cursor;
    document.body.style.cursor = 'wait';

    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    const pdf = new jsPDF({
      orientation: imgWidth > imgHeight ? 'landscape' : 'portrait',
      unit: 'px',
      format: [imgWidth, imgHeight],
    });

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(fileName);

    // Restore cursor
    document.body.style.cursor = originalCursor;
  } catch (error) {
    console.error('PDF Export Error:', error);
    alert('Failed to export PDF. Please try again.');
    document.body.style.cursor = 'default';
  }
};