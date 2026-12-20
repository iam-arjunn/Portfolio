/**
 * Opens the native email app on mobile devices (mailto:)
 * or redirects to Gmail Web Compose on desktop browsers.
 */
export function openSmartEmail(email, subject = 'Hello Arjun — Portfolio Inquiry', body = '') {
  const userAgent = navigator.userAgent || navigator.vendor || window.opera || '';
  const isMobile = /android|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent.toLowerCase());

  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);

  if (isMobile) {
    window.location.href = `mailto:${email}?subject=${encodedSubject}&body=${encodedBody}`;
  } else {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodedSubject}&body=${encodedBody}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  }
}
