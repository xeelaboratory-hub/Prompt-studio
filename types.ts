export interface PromptComponent {
  id: string;
  category: string;
  sub_category?: string;
  display_name: string;
  description_example?: string;
  system_instruction: string;
  framework_acronym?: string; // Specific to framework CSV
  components?: string; // Specific to framework CSV
  structure_template?: string; // Specific to framework CSV
}

export type CategoryType = 'framework' | 'role' | 'task' | 'constraint' | 'format';

export interface SelectionState {
  framework: PromptComponent | null;
  role: PromptComponent | null;
  task: PromptComponent | null;
  constraint: PromptComponent | null;
  format: PromptComponent | null;
}

export interface DataStore {
  frameworks: PromptComponent[];
  roles: PromptComponent[];
  tasks: PromptComponent[];
  constraints: PromptComponent[];
  formats: PromptComponent[];
}