import { Exam } from './Exam.js';
import { Answer } from './Answer.js';
import { Weight } from './Weight.js';

const weight = new Weight({ q1: 2, q2: 2, q3: 2, q4: 2, q5: 2 });
const answer = new Answer('Professor', {
  q1: 'a',
  q2: 'b',
  q3: 'a',
  q4: 'c',
  q5: 'd',
});

const exam = new Exam(answer, weight);

// Adicionando respostas da Alice
exam.add(
  new Answer('Alice', { q1: 'a', q2: 'b', q3: 'b', q4: 'b', q5: 'b' })
);

console.log('Média (Alice):', exam.avg());      // Esperado: 4
console.log('Mínimo:', exam.min());             // Esperado: [4]
console.log('Máximo:', exam.max());             // Esperado: [4]
console.log('Menores que 7:', exam.lt(7));      // Esperado: [4]
console.log('Maiores que 7:', exam.gt(7));      // Esperado: []

// Adicionando respostas do Bob
exam.add(
  new Answer('Bob', { q1: 'c', q2: 'b', q3: 'a', q4: 'c', q5: 'd' })
);

console.log('\n--- Após adicionar Bob ---');
console.log('Média (Alice + Bob):', exam.avg());// Esperado: 6
console.log('Mínimo:', exam.min());             // Esperado: [4]
console.log('Máximo:', exam.max());             // Esperado: [8]
console.log('Menores que 7:', exam.lt(7));      // Esperado: [4]
console.log('Maiores que 7:', exam.gt(7));      // Esperado: [8]