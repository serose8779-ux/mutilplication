export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: number;
  num1: number;
  num2: number;
  answer: number;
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
    
    // 상 난이도의 경우 num2도 범위 내에서 조절할 수 있으나, 일반적으로 구구단은 ? * 1~9 형태가 많으므로 유지
    // 다만 상(11~19)의 경우 11*11 등도 나올 수 있게 조정 가능
    let effectiveNum2 = num2;
    if (difficulty === 'hard') {
      effectiveNum2 = Math.floor(Math.random() * (19 - 2 + 1)) + 2; 
    }

    const pair = `${num1}x${effectiveNum2}`;
    if (!usedPairs.has(pair)) {
      usedPairs.add(pair);
      questions.push({
        id: questions.length + 1,
        num1,
        num2: effectiveNum2,
        answer: num1 * effectiveNum2,
      });
    }
  }

  return questions;
}
