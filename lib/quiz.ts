export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: number;
  num1: number;
  num2: number;
  answer: number;
  options: number[];
}

export function generateQuestions(difficulty: Difficulty): Question[] {
  const questions: Question[] = [];
  const count = 10;

  let min: number, max: number;

  switch (difficulty) {
    case 'easy':
      min = 2;
      max = 5;
      break;
    case 'medium':
      min = 2;
      max = 9;
      break;
    case 'hard':
      min = 11;
      max = 19;
      break;
    default:
      min = 2;
      max = 9;
  }

  const usedPairs = new Set<string>();

  while (questions.length < count) {
    const num1 = Math.floor(Math.random() * (max - min + 1)) + min;
    const num2 = Math.floor(Math.random() * (9 - 1 + 1)) + 1; // 1~9단 곱함

    let effectiveNum2 = num2;
    if (difficulty === 'hard') {
      effectiveNum2 = Math.floor(Math.random() * (19 - 2 + 1)) + 2;
    }

    const pair = `${num1}x${effectiveNum2}`;
    if (!usedPairs.has(pair)) {
      usedPairs.add(pair);
      const answer = num1 * effectiveNum2;

      // Generate options
      const options = new Set<number>();
      options.add(answer);

      while (options.size < 4) {
        // Generate a plausible wrong answer
        const dev1 = Math.floor(Math.random() * 5) - 2; // -2 ~ 2
        const dev2 = Math.floor(Math.random() * 5) - 2; // -2 ~ 2
        let wrongAnswer = (num1 + dev1) * (effectiveNum2 + dev2);

        // Ensure the wrong answer is positive and not already in options
        if (wrongAnswer <= 0 || wrongAnswer === answer) {
          wrongAnswer = answer + (Math.floor(Math.random() * 10) + 1) * (Math.random() < 0.5 ? 1 : -1);
        }

        if (wrongAnswer > 0 && !options.has(wrongAnswer)) {
          options.add(wrongAnswer);
        }
      }

      questions.push({
        id: questions.length + 1,
        num1,
        num2: effectiveNum2,
        answer,
        options: Array.from(options).sort(() => Math.random() - 0.5),
      });
    }
  }

  return questions;
}
