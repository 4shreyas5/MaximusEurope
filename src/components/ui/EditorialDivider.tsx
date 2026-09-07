import { SignatureMark } from "./SignatureMark";

export function EditorialDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-6 ${className}`} aria-hidden="true">
      <span className="h-px w-full max-w-24 bg-sand" />
      <SignatureMark className="h-4 w-8 shrink-0 text-bay" />
      <span className="h-px w-full max-w-24 bg-sand" />
    </div>
  );
}
