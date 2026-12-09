import { Fragment, type ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
};

export function Split({ text, as: Tag = "span", className }: Props) {
  const words = text.split(" ");
  return (
    <Tag className={`split ${className ?? ""}`} data-split aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
