export function checkStringLength(string, maxLength) {
  return string.length <= maxLength;
}

export function isPalindrome(string) {
  const normalized = string.replaceAll(' ', '').toLowerCase();
  let reversed = '';

  for (let i = normalized.length - 1; i >= 0; i--) {
    reversed += normalized[i];
  }

  return normalized === reversed;
}

checkStringLength('проверяемая строка', 20);
isPalindrome('топот');
