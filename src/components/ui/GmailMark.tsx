import type { SVGProps } from "react";

export default function GmailMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 18V6l9 7 9-7v12" stroke="#EA4335" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 6v12" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M21 6v12" stroke="#34A853" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M3 6l9 7 9-7" stroke="#FBBC04" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
