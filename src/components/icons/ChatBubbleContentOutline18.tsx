import type { SVGProps } from "react";

export type ChatBubbleContentOutline18Props = SVGProps<SVGSVGElement> & {
  strokeWidth?: number | string;
};

export function ChatBubbleContentOutline18({
  strokeWidth = 1.5,
  ...props
}: ChatBubbleContentOutline18Props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" {...props}><path d="M13.75,2.75H4.25c-1.105,0-2,.895-2,2v11.5l3.75-3h7.75c1.105,0,2-.895,2-2V4.75c0-1.105-.895-2-2-2Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth}></path><line x1="5.75" y1="6.25" x2="12.25" y2="6.25" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line><line x1="5.75" y1="9.75" x2="10" y2="9.75" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={strokeWidth} data-color="color-2"></line></svg>
  );
}
