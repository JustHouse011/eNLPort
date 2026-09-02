export function showValidationAlert(message: string) {
  if (typeof window !== 'undefined' && typeof window.alert === 'function') {
    window.alert(message);
  } else {
    // Fallback for non-browser environments or tests
    // eslint-disable-next-line no-console
    console.log('ALERT:', message);
  }
}

export default showValidationAlert;
