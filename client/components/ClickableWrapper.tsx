'use client';

export default function ClickableWrapper({ onClick, children }: any) {
  return <div onClick={onClick}>{children}</div>;
}