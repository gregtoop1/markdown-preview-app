import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";

export default function Preview({ markdown }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 overflow-auto h-full">
      <article className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={{
            h1: ({ children, ...props }) => (
              <h1 className="text-3xl font-bold border-b pb-2 mb-3" {...props}>
                {children}
              </h1>
            ),
            h2: ({ children, ...props }) => (
              <h2 className="text-2xl font-semibold mt-4 mb-2" {...props}>
                {children}
              </h2>
            ),
            h3: ({ children, ...props }) => (
              <h3 className="text-xl font-semibold mt-4 mb-2" {...props}>
                {children}
              </h3>
            ),
            p: ({ children, ...props }) => (
              <p className="mb-2 leading-relaxed text-gray-800" {...props}>
                {children}
              </p>
            ),
            a: ({ children, ...props }) => (
              <a
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
                {...props}
              >
                {children}
              </a>
            ),
            img: ({ alt, ...props }) => (
              // images are responsive and keep aspect ratio
              <img className="max-w-full h-auto rounded" alt={alt} {...props} />
            ),
            blockquote: ({ children, ...props }) => (
              <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600 my-4" {...props}>
                {children}
              </blockquote>
            ),
            ul: ({ children, ...props }) => (
              <ul className="ml-6 list-disc space-y-1" {...props}>
                {children}
              </ul>
            ),
            ol: ({ children, ...props }) => (
              <ol className="ml-6 list-decimal space-y-1" {...props}>
                {children}
              </ol>
            ),
            li: ({ children, ...props }) => (
              <li className="mb-1" {...props}>
                {children}
              </li>
            ),
            table: ({ children, ...props }) => (
              <div className="overflow-auto my-4">
                <table className="min-w-full text-left divide-y divide-gray-200" {...props}>
                  {children}
                </table>
              </div>
            ),
            thead: ({ children, ...props }) => (
              <thead className="bg-gray-50" {...props}>
                {children}
              </thead>
            ),
            th: ({ children, ...props }) => (
              <th className="px-3 py-2 text-sm font-semibold text-gray-700" {...props}>
                {children}
              </th>
            ),
            td: ({ children, ...props }) => (
              <td className="px-3 py-2 align-top text-sm text-gray-700" {...props}>
                {children}
              </td>
            ),
            // code: inline vs block
            code: ({ node, inline, className, children, ...props }) => {
              if (inline) {
                return (
                  <code className="bg-gray-100 px-1 py-0.5 rounded text-sm" {...props}>
                    {children}
                  </code>
                );
              }
              // block code — keep rehype-highlight's language classes on the <code> element
              return (
                <pre className="bg-gray-900 text-white p-4 rounded-md overflow-auto text-sm">
                  <code className={className} {...props}>
                    {children}
                  </code>
                </pre>
              );
            },
          }}
        >
          {markdown}
        </ReactMarkdown>
      </article>
    </div>
  );
}
