import type { MDXComponents } from "mdx/types";

// Typography for MDX blog posts (required by @next/mdx in the App Router).
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-14 mb-4 text-title" {...props} />,
  h3: (props) => <h3 className="mt-10 mb-3 text-xl" {...props} />,
  p: (props) => <p className="my-5 leading-relaxed" {...props} />,
  a: (props) => <a className="link" {...props} />,
  ul: (props) => <ul className="my-5 list-disc space-y-2 ps-6" {...props} />,
  ol: (props) => <ol className="my-5 list-decimal space-y-2 ps-6" {...props} />,
  strong: (props) => <strong className="font-semibold text-text" {...props} />,
  code: (props) => <code className="bg-film px-1.5 py-0.5 font-mono text-[0.85em]" {...props} />,
  pre: (props) => <pre dir="ltr" className="my-6 overflow-x-auto bg-film p-5 text-sm [&_code]:bg-transparent [&_code]:p-0" {...props} />,
  blockquote: (props) => <blockquote className="my-6 border-s-4 border-red ps-5" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
