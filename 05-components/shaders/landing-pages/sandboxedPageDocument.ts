export type SandboxedPageDocumentOptions = {
  presentation?: "page" | "background";
  canvasSelector?: string;
  visualSelector?: string;
};

export function buildSandboxedPageDocument(
  source: string,
  options: SandboxedPageDocumentOptions = {}
): string {
  if (!source) return "";
  if (options.presentation !== "background" || !options.canvasSelector) {
    return source;
  }
  const presentationStyle = `
<style data-threeui-sandboxed-presentation>
  html[data-threeui-presentation="background"],
  html[data-threeui-presentation="background"] body {
    width: 100% !important;
    height: 100% !important;
    min-height: 100% !important;
    overflow: hidden !important;
  }
  html[data-threeui-presentation="background"] body * {
    visibility: hidden !important;
    pointer-events: none !important;
  }
  html[data-threeui-presentation="background"] ${options.canvasSelector},
  html[data-threeui-presentation="background"] ${options.canvasSelector} * {
    visibility: visible !important;
  }
</style>
`;
  return source
    .replace("<html", '<html data-threeui-presentation="background"')
    .replace("</head>", `${presentationStyle}</head>`);
}
