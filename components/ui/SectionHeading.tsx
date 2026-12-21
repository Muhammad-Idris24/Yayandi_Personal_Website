import type { ReactNode } from "react";

type Props = {
  title: string;
  children?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

/** Section title with an optional supporting sentence. */
export function SectionHeading({ title, children, as: Tag = "h2", id, className = "" }: Props) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Tag id={id} className="display-md">
        {title}
      </Tag>
      {children ? <p className="lead mt-4 text-grey [.on-dark_&]:text-mist">{children}</p> : null}
    </div>
  );
}
