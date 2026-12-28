import type { AnchorHTMLAttributes } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  hash?: string;
  active?: boolean;
};

export function Link({ to, hash, active, ...props }: LinkProps) {
  const path = to === "/" ? "/" : to.replace(/\/$/, "") + "/";
  return <a {...props} href={path + (hash ? "#" + hash : "")} aria-current={active ? "page" : undefined} data-status={active ? "active" : undefined} />;
}
