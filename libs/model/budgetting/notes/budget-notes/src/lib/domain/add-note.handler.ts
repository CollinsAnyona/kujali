import { FunctionHandler } from '@ngfi/functions';
import { HandlerTools } from '@iote/cqrs';
import { FunctionContext } from '@ngfi/functions';

import { AddNoteToBudgetCommand } from './add-note.command';

/**
 * Generic interface for command handlers
 */
export interface ICommandHandler<TCommand> {
  execute(command: TCommand): Promise<void>;
}

/**
 * Result type for the AddNoteToBudget operation
 */
export interface AddNoteToBudgetResult {
  success: boolean;
  noteId?: string;
  message?: string;
}

/**
 * Handler for adding notes to budgets.
 * Implements the Command side of CQRS pattern.
 */
export class AddNoteToBudgetHandler extends FunctionHandler<AddNoteToBudgetCommand, AddNoteToBudgetResult> {
  
  async execute(
    command: AddNoteToBudgetCommand, 
    context: FunctionContext, 
    tools: HandlerTools
  ): Promise<AddNoteToBudgetResult> {
    
    // Basic validation
    if (!command.budgetId || command.budgetId.trim() === '') {
      return {
        success: false,
        message: 'Budget ID is required'
      };
    }

    if (!command.content || command.content.trim() === '') {
      return {
        success: false,
        message: 'Note content cannot be empty'
      };
    }

    if (!command.authorId || command.authorId.trim() === '') {
      return {
        success: false,
        message: 'Author ID is required'
      };
    }

    try {
      // Get repository from handler toolkit
      const repository = tools.getRepository();
      
      // Create note object
      const note = {
        id: this.generateNoteId(),
        budgetId: command.budgetId,
        content: command.content.trim(),
        authorId: command.authorId,
        timestamp: command.timestamp,
        createdAt: new Date(),
        updatedAt: new Date()
      };

      // Add note using repository
      await repository.addNote(note);

      return {
        success: true,
        noteId: note.id,
        message: 'Note added successfully'
      };

    } catch (error) {
      return {
        success: false,
        message: `Failed to add note: ${error.message}`
      };
    }
  }

  /**
   * Generate a unique ID for the note
   */
  private generateNoteId(): string {
    return `note_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}