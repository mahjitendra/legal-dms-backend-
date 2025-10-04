import { BaseException } from './base.exception';

export class ValidationException extends BaseException {
  public readonly errors: Record<string, unknown>;

  constructor(message = 'Validation Failed', errors: Record<string, unknown> = {}) {
    super(message, 400);
    this.errors = errors;
  }
}