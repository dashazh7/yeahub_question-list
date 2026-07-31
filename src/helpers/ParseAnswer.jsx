import { useMemo } from "react";
import DOMPurify from "dompurify";
import parse, { domToReact } from "html-react-parser";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function getTextFromNode(node) {
    if (!node) {
        return "";
    }

    if (node.type === "text") {
        return node.data || "";
    }

    if (node.children) {
        return node.children.map(getTextFromNode).join("");
    }

    return "";
}

function getCodeLanguage(className = "") {
    const match = className.match(/language-([^\s]+)/);
    const language = match?.[1] || "";

    switch (language) {
        case "typescriptreact":
            return "tsx";

        case "javascriptreact":
            return "jsx";

        case "typescript":
            return "typescript";

        case "javascript":
            return "javascript";

        case "html":
            return "markup";

        case "css":
            return "css";

        case "json":
            return "json";

        case "bash":
            return "bash";

        case "sql":
            return "sql";

        default:
            return "text";
    }
}

export default function ParseAnswer({ answer }) {
    const parsedAnswer = useMemo(() => {
        const cleanHtml = DOMPurify.sanitize(answer || "", {
            FORBID_ATTR: ["style"],
        });

        return parse(cleanHtml, {
            replace(domNode) {
                if (domNode.type === "tag" && domNode.name === "br") {
                    return;
                }

                if (domNode.type === "tag") {
                    const text = getTextFromNode(domNode).replace(/\u00A0/g, "").trim();

                    const hasMeaningfulChild = domNode.children?.some((child) => child.type === "tag" &&
                        [
                            "img",
                            "video",
                            "iframe",
                            "svg",
                            "pre",
                            "table",
                            "ul",
                            "ol",
                        ].includes(child.name)
                    );

                    if (!text && !hasMeaningfulChild) {
                        return <></>;
                    }
                }

                if (domNode.type === "tag" && domNode.name === "li") {
                    const removeBullet = (node) => {
                        if (node.type === "text") {
                            node.data = node.data.replace(/^•\s*/, "");
                        }

                        if (node.children) {
                            node.children.forEach(removeBullet);
                        }
                    };

                    domNode.children.forEach(removeBullet);

                    return (
                        <li>
                            {domToReact(domNode.children)}
                        </li>
                    );
                }

                if (domNode.type !== "tag" || domNode.name !== "pre") {
                    return;
                }

                const codeNode = domNode.children?.find((child) => child.type === "tag" && child.name === "code");

                if (!codeNode) {
                    return;
                }

                const code = getTextFromNode(codeNode);

                const language = getCodeLanguage(codeNode.attribs?.class || "");

                return (
                    <SyntaxHighlighter
                        language={language}
                        style={oneDark}
                        customStyle={{
                            borderRadius: "10px",
                            fontSize: "14px",
                        }}
                    >
                        {code}
                    </SyntaxHighlighter>
                );
            },
        });
    }, [answer]);

    return parsedAnswer;
}