// Semantic CSS linting only; oxfmt owns formatting.
export default {
  extends: ["stylelint-config-standard"],
  rules: {
    "no-descending-specificity": null,
    "comment-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "value-keyword-case": null,
    "import-notation": null,
    "hue-degree-notation": null, // oklch hues are written unitless in tokens.css
    "selector-class-pattern": null, // BEM-style names: ledger__date, item__rubric
    "property-no-vendor-prefix": null, // -webkit-text-size-adjust still needs the prefix
  },
  overrides: [
    // Scoped <style> blocks in components, via postcss-html. :global() is not a
    // pseudo-class stylelint knows, and oxfmt owns the blank lines here.
    {
      files: ["**/*.astro", "**/*.svelte"],
      customSyntax: "postcss-html",
      rules: {
        "selector-pseudo-class-no-unknown": [true, { ignorePseudoClasses: ["global"] }],
        "rule-empty-line-before": null,
        "at-rule-empty-line-before": null,
      },
    },
  ],
};
