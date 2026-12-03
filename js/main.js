import { generatePhotos } from './data.js';
import { checkStringLength, isPalindrome } from './functions.js';

const similarPhotos = generatePhotos();

const isStringValid = checkStringLength('проверяемая строка', 20);
const isWordPalindrome = isPalindrome('топот');

export { similarPhotos, isStringValid, isWordPalindrome};

