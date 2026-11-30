export class ForbiddenError extends Error {
  readonly code = "FORBIDDEN" as const;

  constructor(message = "You are not allowed to perform this action") {
    super(message);
    this.name = "ForbiddenError";
  }
}
