import { cn } from "@/lib/utils";

export type ErrorMessageProps = {
  message: string | null;
  className?: string;
};

export function ErrorMessage({ message, className }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <p
      role="alert"
      className={cn("text-lg text-error-five break-words", className)}
    >
      {message}
    </p>
  );
}
