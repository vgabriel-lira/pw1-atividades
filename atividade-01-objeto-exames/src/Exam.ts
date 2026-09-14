import { Weight } from './Weight.js';
import { Answer } from './Answer.js';

export interface StudentExam {
  student: string;
  values: Record<string, string>;
  grade?: number;
}

export class Exam {
  private weight: Weight;
  private answer: Answer;
  private exams: StudentExam[];

  constructor(answer: Answer | any, weight: Weight | any) {
    this.answer =
      answer instanceof Answer
        ? answer
        : new Answer(answer.person || answer.student, answer.values);

    this.weight =
      weight instanceof Weight ? weight : new Weight(weight);

    this.exams = [];
  }

  public add(exam: StudentExam | Answer): void {
    const studentData: StudentExam =
      exam instanceof Answer
        ? { student: exam.student, values: exam.values }
        : { ...exam };

    const official = this.answer.values;
    const weights = this.weight.values;

    // Cálculo da nota somando o peso das questões corretas
    studentData.grade = Object.keys(studentData.values).reduce((total, q) => {
      const isCorrect = studentData.values[q] === official[q];
      const qWeight = weights[q] ?? 0;
      return total + (isCorrect ? qWeight : 0);
    }, 0);

    this.exams.push(studentData);
  }

  public avg(): number {
    if (this.exams.length === 0) return 0;
    const sum = this.exams.reduce((acc, curr) => acc + (curr.grade ?? 0), 0);
    return sum / this.exams.length;
  }

  public min(count: number = 1): number[] {
    const grades = this.exams.map((e) => e.grade ?? 0).sort((a, b) => a - b);
    return grades.slice(0, count);
  }

  public max(count: number = 1): number[] {
    const grades = this.exams.map((e) => e.grade ?? 0).sort((a, b) => a - b);
    return grades.slice(-count);
  }

  public lt(limit: number): number[] {
    const grades = this.exams.map((e) => e.grade ?? 0);
    return grades.filter((g) => g < limit);
  }

  public gt(limit: number): number[] {
    const grades = this.exams.map((e) => e.grade ?? 0);
    return grades.filter((g) => g > limit);
  }
}