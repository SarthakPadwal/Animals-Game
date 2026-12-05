window.APP_DATA = {
  // Interactive animals on the landing page (no birthday spoilers!)
  meadowCritters: [
    {
      id: 'fox',
      name: 'Rusty the Fox',
      quote: 'The morning breeze smells like adventure today! Ready to explore?',
      bg: 'from-orange-50 to-amber-50',
      badge: 'Curious Explorer'
    },
    {
      id: 'owl',
      name: 'Oliver the Owl',
      quote: 'Hoo-hoo! Answer 5 quick questions and see what awaits at the end.',
      bg: 'from-amber-50 to-stone-100',
      badge: 'Meadow Guardian'
    },
    {
      id: 'bunny',
      name: 'Clover the Bunny',
      quote: 'I heard there is a special surprise waiting for someone awesome!',
      bg: 'from-rose-50 to-orange-50',
      badge: 'Joy Hopper'
    },
    {
      id: 'deer',
      name: 'Willow the Deer',
      quote: 'Take a deep breath, smile, and enjoy the little woodland quiz.',
      bg: 'from-emerald-50 to-teal-50',
      badge: 'Gentle Spirit'
    }
  ],

  // 5 very simple, fun quiz questions (awards marks out of 5!)
  quizQuestions: [
    {
      id: 1,
      question: 'Which woodland friend is famous for its big bushy orange tail?',
      animalReaction: 'Rusty the Fox is wagging his tail!',
      options: [
        { text: 'A Curious Fox', isCorrect: true, emoji: '🦊' },
        { text: 'A Sleepy Turtle', isCorrect: false, emoji: '🐢' },
        { text: 'A Purple Penguin', isCorrect: false, emoji: '🐧' },
        { text: 'A Dancing Frog', isCorrect: false, emoji: '🐸' }
      ]
    },
    {
      id: 2,
      question: 'What sound does Oliver the Owl make when he says hello?',
      animalReaction: 'Oliver the Owl blinks his big golden eyes!',
      options: [
        { text: 'Moo-moo!', isCorrect: false, emoji: '🐮' },
        { text: 'Hoo-hoo!', isCorrect: true, emoji: '🦉' },
        { text: 'Meow!', isCorrect: false, emoji: '🐱' },
        { text: 'Bzz-bzz!', isCorrect: false, emoji: '🐝' }
      ]
    },
    {
      id: 3,
      question: 'Which treat does Clover the Bunny love to munch on?',
      animalReaction: 'Clover the Bunny wiggles her nose!',
      options: [
        { text: 'Spicy Tacos', isCorrect: false, emoji: '🌮' },
        { text: 'Crunchy Carrots', isCorrect: true, emoji: '🥕' },
        { text: 'Salty Pretzels', isCorrect: false, emoji: '🥨' },
        { text: 'Ice Cubes', isCorrect: false, emoji: '🧊' }
      ]
    },
    {
      id: 4,
      question: 'What pops up in the sky after a sunny rain shower in the meadow?',
      animalReaction: 'Willow the Deer looks up at the clouds!',
      options: [
        { text: 'A Bright Rainbow', isCorrect: true, emoji: '🌈' },
        { text: 'A Giant Snowflake', isCorrect: false, emoji: '❄️' },
        { text: 'A Falling Star', isCorrect: false, emoji: '🌠' },
        { text: 'A Flying Saucer', isCorrect: false, emoji: '🛸' }
      ]
    },
    {
      id: 5,
      question: 'Final question: What is the best thing to share with friends?',
      animalReaction: 'All the woodland animals gather around with big smiles!',
      options: [
        { text: 'A Big Smile & Good Laughs', isCorrect: true, emoji: '😊' },
        { text: 'A Grumpy Monday', isCorrect: false, emoji: '😤' },
        { text: 'Lost Keys', isCorrect: false, emoji: '🔑' },
        { text: 'Wet Socks', isCorrect: false, emoji: '🧦' }
      ]
    }
  ],

  // Grand Finale — revealed after opening the pink gift!
  birthdayReveal: {
    name: 'Rutuja',
    headline: 'Happy Birthday, Rutuja!',
    subheadline: 'Wishing you the brightest, happiest day ever',
    memoryPhoto: 'assets/photo.jpg',
    memoryNote: 'One of the memorable photos 💖',
    message:
      'May your year ahead be filled with endless smiles, cozy moments, exciting adventures, and everything that makes your heart happiest. Thank you for being such an amazing friend—have the most wonderful birthday!',
    signOff: 'Warmest birthday wishes & lots of love ✨'
  }
};
