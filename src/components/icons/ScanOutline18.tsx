import type { SVGProps } from "react";

export type ScanOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ScanOutline18({
  strokeWidth = 1.5,
  ...props
}: ScanOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M2.75,6.25v-1.5c0-1.105,.895-2,2-2h2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><path d="M11.25,2.75h2c1.105,0,2,.895,2,2v1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><path d="M15.25,11.75v1.5c0,1.105-.895,2-2,2h-2" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><path d="M6.75,15.25h-2c-1.105,0-2-.895-2-2v-1.5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><line x1="16.25" y1="9" x2="1.75" y2="9" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></svg>
  );
}
