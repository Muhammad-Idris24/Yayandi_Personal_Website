import { Fragment } from "react";
import { TextLink } from "./TextLink";

const LINK = /\[([^\]]+)\]\(((?:\/(?!\/)|#|https:\/\/|mailto:)[^\s)]*)\)/g;

/** Plain text from the CMS in which links may be written as [label](address). */
export function InlineText({ text }: { text: string }) {
  // split() with two capture groups gives: text, label, address, text, label, address, text…
  const parts = text.split(LINK);
  const nodes = [];
  for (let index = 0; index < parts.length; index += 3) {
    const label = parts[index + 1];
    nodes.push(
      <Fragment key={index}>
        {parts[index]}
        {label ? <TextLink href={parts[index + 2] ?? "/"}>{label}</TextLink> : null}
      </Fragment>,
    );
  }
  return <>{nodes}</>;
}
