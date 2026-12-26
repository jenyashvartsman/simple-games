/** English text for Brick Breaker. */
export const brickBreakerText = {
  name: 'Brick Breaker',
  shortDescription: 'Bounce the ball, break the bricks.',
  pictureLabel: 'A smiling ball bouncing off a paddle into rows of colorful bricks with faces',
  levels: {
    easy: { name: 'Easy', ball: 'slow ball' },
    medium: { name: 'Medium', ball: 'quick ball' },
    hard: { name: 'Hard', ball: 'fast ball' },
  },
  howToPlay: 'Slide the paddle to bounce the ball. Break every colored brick to win!',
} as const;
