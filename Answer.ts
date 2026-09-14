export class Answer {
  private _student: string;
  private _values: Record<string, string>;

  constructor(studentOrPerson: string, values: Record<string, string>) {
    this._student = studentOrPerson;
    this._values = values;
  }

  public get student(): string {
    return this._student;
  }

  public get values(): Record<string, string> {
    return this._values;
  }
}