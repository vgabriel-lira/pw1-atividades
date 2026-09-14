export class Weight {
  private _values: Record<string, number>;

  constructor(values: Record<string, number>) {
    this._values = values;
  }

  public get values(): Record<string, number> {
    return this._values;
  }
}