import { generatePhotos } from './data.js';
import { checkStringLength, isPalindrome } from './functions.js';
import { renderThumbnails } from './thumbnails.js';

const similarPhotos = generatePhotos();

renderThumbnails(similarPhotos);

const isStringValid = checkStringLength('проверяемая строка', 20);
const isWordPalindrome = isPalindrome('топот');

export { similarPhotos, isStringValid, isWordPalindrome};

