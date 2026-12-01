const NAMES = [
  'Артём',
  'Иван',
  'Мария',
  'Елена',
  'Ольга'
];
const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];
const DESCRIPTIONS = [
  'Красивый закат сегодня',
  'Отдыхаю на море',
  'Вкусный завтрак',
  'Прогулка по городу',
  'Мой любимый питомец'
];

const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

let commentId = 0;

const createComment = () => {
  commentId += 1;

  let message = getRandomArrayElement(MESSAGES);
  if (getRandomInteger(1, 2) === 2) {
    const secondSentence = getRandomArrayElement(MESSAGES);
    if (secondSentence !== message) {
      message = `${message} ${secondSentence}`;
    }
  }

  return {
    id: commentId,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: message,
    name: getRandomArrayElement(NAMES),
  };
};

const createPhoto = (_, index) => {
  const commentsCount = getRandomInteger(0, 30);

  const comments = Array.from({ length: commentsCount }, createComment);

  return {
    id: index + 1,
    url: `photos/${index + 1}.jpg`,
    description: getRandomArrayElement(DESCRIPTIONS),
    likes: getRandomInteger(15, 200),
    comments: comments,
  };
};

const generatePhotos = () => Array.from({ length: 25 }, createPhoto);

generatePhotos();
