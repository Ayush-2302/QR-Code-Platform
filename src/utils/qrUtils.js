import QRCode from 'qrcode';

export const generateQR = async (data, options = {}) => {
  const defaultOptions = {
    errorCorrectionLevel: 'M', // Medium
    type: 'image/png',
    quality: 0.92,
    margin: 1,
    color: {
      dark: '#000000',
      light: '#FFFFFF'
    },
    width: 256,
    ...options
  };

  try {
    const qrDataURL = await QRCode.toDataURL(data, defaultOptions);
    return qrDataURL;
  } catch (error) {
    console.error('QR generation failed:', error);
    throw error;
  }
};

export const encodeQRData = (type, inputData) => {
  switch (type) {
    case 'url':
      return inputData.url;
    case 'pdf':
      return inputData.url; // Assume URL to PDF
    case 'image':
      return inputData.url;
    case 'video':
      return inputData.url;
    case 'wifi':
      return `WIFI:S:${inputData.ssid};T:${inputData.security};P:${inputData.password};;`;
    case 'vcard':
      const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${inputData.name}\nTEL:${inputData.phone}\nEMAIL:${inputData.email}\nADR:${inputData.address}\nEND:VCARD`;
      return vcard;
    case 'menu':
      return inputData.url; // Digital menu URL
    case 'mp3':
      return inputData.url;
    case 'text':
      return inputData.text;
    case 'email':
      return `mailto:${inputData.email}?subject=${encodeURIComponent(inputData.subject)}&body=${encodeURIComponent(inputData.body)}`;
    case 'sms':
      return `sms:${inputData.phone}?body=${encodeURIComponent(inputData.message)}`;
    case 'social':
      return inputData.url; // Profile URL
    case 'payment':
      return inputData.address; // e.g., Bitcoin address
    default:
      return inputData.text || '';
  }
};

export const applyCustomization = async (qrDataURL, customOptions) => {
  // Basic customization: For advanced (logo, shapes), use canvas
  if (customOptions.logo) {
    // Placeholder for logo overlay; in full impl, use canvas to draw logo on QR
    console.log('Logo overlay applied:', customOptions.logo);
  }
  if (customOptions.colors) {
    // Regenerate with new colors (placeholder: full impl needs original data)
    const options = {
      color: {
        dark: customOptions.colors.foreground || '#000000',
        light: customOptions.colors.background || '#FFFFFF'
      }
    };
    // TODO: For full color customization, regenerate from original data passed as param
    console.log('Colors applied:', options.color);
  }
  return qrDataURL;
};

// Mock tracking function (for dynamic QRs)
export const trackScan = (qrId, userAgent, location) => {
  // In real impl, POST to API
  console.log(`Scan tracked for QR ${qrId}: ${userAgent} from ${location}`);
  return { id: qrId, timestamp: new Date().toISOString() };
};
