import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cx } from "./ui";

const base =
  "w-full rounded-2xl border bg-white px-[18px] text-[16px] text-ink placeholder:text-ink/40 outline-none transition-[border-color,box-shadow] duration-300 focus:border-ink focus:shadow-[0_0_0_4px_rgba(255,91,36,0.15)]";

export function Field({
  label,
  error,
  hint,
  ...input
}: { label: string; error?: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium">
        {label}
      </label>
      <input
        id={id}
        {...input}
        aria-invalid={!!error}
        aria-describedby={error || hint ? msgId : undefined}
        className={cx(base, "h-[52px]", error ? "border-orange" : "border-line")}
      />
      {(error || hint) && (
        <p id={msgId} className={cx("text-[13px]", error ? "text-orange" : "text-muted")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, error, ...input }: { label: string; error?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium">
        {label}
      </label>
      <textarea
        id={id}
        {...input}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-msg` : undefined}
        className={cx(base, "min-h-[150px] resize-y py-3.5", error ? "border-orange" : "border-line")}
      />
      {error && (
        <p id={`${id}-msg`} className="text-[13px] text-orange">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden honeypot input — real users never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}
