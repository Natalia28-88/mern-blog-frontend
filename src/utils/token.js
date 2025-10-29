export function getGuestToken() {
  let token = localStorage.getItem('guestToken');
  if (!token) {
    token = crypto.randomUUID();
    localStorage.setItem('guestToken', token);
  }
  return token;
}
