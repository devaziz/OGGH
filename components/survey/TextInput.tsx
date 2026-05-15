'use client';

type Props = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  maxLength?: number;
  multiline?: boolean;
};

export function TextInput({ value, onChange, placeholder, maxLength = 1000, multiline = true }: Props) {
  const remaining = maxLength - value.length;
  const common = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    placeholder,
    maxLength,
    className:
      'focus-ring w-full rounded-xl border border-border bg-white/60 px-4 py-3.5 text-base text-ink outline-none placeholder:text-muted/70 focus:border-accent',
  };

  return (
    <div className="mt-6">
      {multiline ? (
        <textarea
          {...(common as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          rows={5}
        />
      ) : (
        <input
          type="text"
          {...(common as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      <div className="mt-1.5 flex justify-between text-xs text-muted">
        <span>İsim, e-posta veya telefon yazma — otomatik gizlenir.</span>
        <span>{remaining} karakter kaldı</span>
      </div>
    </div>
  );
}
