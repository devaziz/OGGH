export type ChoiceOption = {
  value: string;
  label: string;
  description?: string;
};

export type Question =
  | {
      id: string;
      type: 'city';
      title: string;
      subtitle?: string;
    }
  | {
      id: string;
      type: 'scale';
      title: string;
      subtitle?: string;
      min: number;
      max: number;
      minLabel: string;
      maxLabel: string;
    }
  | {
      id: string;
      type: 'single';
      title: string;
      subtitle?: string;
      options: ChoiceOption[];
      allowOther?: boolean;
    }
  | {
      id: string;
      type: 'multi';
      title: string;
      subtitle?: string;
      options: ChoiceOption[];
      allowOther?: boolean;
    }
  | {
      id: string;
      type: 'text';
      title: string;
      subtitle?: string;
      placeholder?: string;
      optional?: boolean;
      maxLength?: number;
    };

export type Kademe = 'lise' | 'universite';
