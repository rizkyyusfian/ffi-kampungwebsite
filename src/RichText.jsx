import { Fragment } from "react";

const blocks = {
  paragraph: "p",
  blockquote: "blockquote",
  bulletList: "ul",
  orderedList: "ol",
  listItem: "li",
  tableRow: "tr",
  tableHeader: "th",
  tableCell: "td",
};

function safeLink(value) {
  if (
    typeof value !== "string" ||
    !/^https?:\/\//i.test(value) ||
    /\s/.test(value)
  )
    return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? value : null;
  } catch {
    return null;
  }
}

function renderNode(node, key, depth = 0) {
  if (!node || depth > 24) return null;
  const { type, attrs } = node;
  if (type === "text" && typeof node.text === "string") {
    let result = node.text;
    for (const mark of Array.isArray(node.marks) ? node.marks : []) {
      if (mark?.type === "bold") result = <strong>{result}</strong>;
      if (mark?.type === "italic") result = <em>{result}</em>;
      if (mark?.type === "underline") result = <u>{result}</u>;
      if (mark?.type === "strike") result = <s>{result}</s>;
      if (mark?.type === "highlight") result = <mark>{result}</mark>;
      if (mark?.type === "link") {
        const href = safeLink(mark.attrs?.href);
        if (href) result = <a href={href}>{result}</a>;
      }
    }
    return <Fragment key={key}>{result}</Fragment>;
  }
  if (type === "hardBreak") return <br key={key} />;
  if (type === "horizontalRule") return <hr key={key} />;

  const children = Array.isArray(node.content)
    ? node.content.map((child, index) => renderNode(child, index, depth + 1))
    : null;

  if (type === "taskList")
    return (
      <ul key={key} className="rich-task-list" role="list">
        {children}
      </ul>
    );
  if (type === "taskItem") {
    return (
      <li key={key} className="rich-task-item">
        <input
          type="checkbox"
          checked={attrs?.checked === true}
          disabled
          aria-hidden="true"
        />
        <div>
          <span className="rich-visually-hidden">
            {attrs?.checked === true ? "✓ " : "☐ "}
          </span>
          {children}
        </div>
      </li>
    );
  }
  if (type === "table") {
    return (
      <div className="rich-table-scroll" tabIndex={0} key={key}>
        <table>
          <tbody>{children}</tbody>
        </table>
      </div>
    );
  }
  const level = [2, 3, 4, 5, 6].includes(attrs?.level) ? attrs.level : 2;
  const Tag =
    type === "heading"
      ? "h" + level
      : Object.hasOwn(blocks, type)
        ? blocks[type]
        : null;
  if (!Tag) return <Fragment key={key}>{children}</Fragment>;

  const props = {};
  if (
    (type === "heading" || type === "paragraph") &&
    ["left", "center", "right"].includes(attrs?.textAlign)
  ) {
    props.style = { textAlign: attrs.textAlign };
  }
  if (type === "orderedList" && Number.isSafeInteger(attrs?.start)) {
    props.start = attrs.start;
  }
  if (type === "tableCell" || type === "tableHeader") {
    for (const [source, target] of [
      ["rowspan", "rowSpan"],
      ["colspan", "colSpan"],
    ]) {
      const count = attrs?.[source];
      if (Number.isInteger(count) && count > 1 && count <= 100)
        props[target] = count;
    }
  }
  return (
    <Tag key={key} {...props}>
      {children}
    </Tag>
  );
}

export default function RichText({ value = "" }) {
  if (value.trimStart().startsWith("{")) {
    try {
      const doc = JSON.parse(value);
      if (doc?.type === "doc" && Array.isArray(doc.content)) {
        return doc.content.map((node, i) => renderNode(node, i));
      }
    } catch {
      // Older content may be plain text.
    }
  }
  return value ? <p>{value}</p> : null;
}
