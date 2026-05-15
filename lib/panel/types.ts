export type CategoryCount = { key: string; label: string; count: number };

export type IlData = {
  il: string;
  katilim: number;
  ortGuvenlik: number | null;
};

export type ManifestoCard = {
  id: string;
  text: string;
  kademe: 'lise' | 'universite';
  il: string;
  submittedAt: string;
};

export type PanelData = {
  total: number;
  toplamIl: number;
  lise: {
    count: number;
    ortGuvenlik: number | null;
  };
  uni: {
    count: number;
    ortGuvenlik: number | null;
    ortMufredat: number | null;
  };
  harita: IlData[];
  rehberlik: CategoryCount[];
  platform: CategoryCount[];
  aitOlma: CategoryCount[];
  mufredatHistogram: number[]; // length 10, index 0 = score 1
  mentorluk: CategoryCount[];
  reform: CategoryCount[];
  manifesto: ManifestoCard[];
};

export type SurveyRow = {
  id: string;
  submitted_at: string;
  kademe: 'lise' | 'universite';
  il: string;
  guvenlik_skor: number | null;
  answers: Record<string, unknown> | null;
  pilot: boolean;
};
