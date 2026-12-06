import type { SVGProps } from "react";

export type ChartPieOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ChartPieOutline18({
  strokeWidth = 1.5,
  ...props
}: ChartPieOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M15.602,12c-1.141,2.507-3.668,4.25-6.602,4.25-4.004,0-7.25-3.246-7.25-7.25,0-2.934,1.743-5.461,4.25-6.602" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><path d="M16.25,9c0-4.004-3.246-7.25-7.25-7.25v7.25h7.25Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></path></svg>
  );
}
