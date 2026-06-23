export interface Ticket {

  id?: number;

  title: string;

  description: string;

  category: string;

  priority?: string;

  // aiPriority?: string;

  // adminPriority?: string;

  status?: string;

  createdDate?: Date;

  updatedDate?: Date;

  createdBy?: String;

  assignedTo?: String;

  remarks?: string;
}