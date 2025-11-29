/**
 * Command to add a note to a budget.
 * Encapsulates all the data needed to perform this operation.
 */
export class AddNoteToBudgetCommand {
  constructor(
    public readonly budgetId: string,
    public readonly content: string,
    public readonly authorId: string,
    public readonly timestamp?: Date
  ) {
    this.timestamp = timestamp || new Date();
  }
}