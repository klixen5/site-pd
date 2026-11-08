export function makeQuestion(i) {
  return {
    id: i + 1,
    question: `Вопрос ${i + 1}`,
    type: 'single',
    options: ['Вариант А', 'Вариант Б', 'Вариант В', 'Вариант Г'],
    correctAnswer: 0
  }
}
