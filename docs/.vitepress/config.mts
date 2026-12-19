import { SearchPlugin } from "vitepress-plugin-search";
import { withMermaid } from "vitepress-plugin-mermaid";

// https://vitepress.dev/reference/site-config
export default withMermaid({
  title: "DevDojo",
  description: "A VitePress Site",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "GraphQL-Voyager", link: "/voyager/index.html", target: "_blank" }
    ],

    sidebar: [
      {
        text: "Getting started",
        items: [{ text: "About", link: "/getting_started/index.md" }],
      },
      {
        text: "Architecture",
        items: [
          { text: "Overview", link: "/architecture/index.md" },
          { text: "GraphQL and REST", link: "/architecture/graphql_rest.md" },
          { text: "SOLID", link: "/architecture/solid.md" },
          { text: "Input Validation", link: "/architecture/validation.md" },
          { text: "Ratelimit", link: "/architecture/ratelimit.md" },
          { text: "User Roles", link: "/architecture/user_roles.md" },
        ],
      },
      {
        text: "Compiler",
        items: [
          { text: "Overview", link: "/compiler/index.md" },
          {
            text: "Implement Compiler",
            link: "/compiler/implement_compiler.md",
          },
        ],
      },

      {
        text: "Migration",
        items: [{ text: "Flyway", link: "/migration/flyway.md" }],
      },
      {
        text: "Deployment",
        items: [
          { text: "Pipeline Execution", link: "/deployment/pipeline_execution.md" },
          { text: "Container", link: "/deployment/container.md" },
          { text: "Supabase", link: "/deployment/supabase.md" },
          { text: "App", link: "/deployment/app.md" },
          { text: "Terraform", link: "/deployment/terraform.md" },
          { text: "Renovate", link: "/deployment/renovate.md" },
        ],
      },
      {
        text: "Developer Guide",
        items: [
            { text: "Aspects", link: "/development/aspects.md" },
            { text: "Repositories", link: "/development/repositories.md" },
            { text: "Known issues", link: "/development/known_issues.md" },
            { text: "Maintenance Overview", link: "/development/maintenance_overview.md" },
            { text: "Dependency Management", link: "/development/dependency_management.md" },
            { text: "Versioning", link: "/development/versioning.md" },
        ],
      },
      {
        text: "Access tokens",
        items: [
            { text: "Renovate", link: "/access_token/renovate_token.md" },
            { text: "Terraform", link: "/access_token/terraform_token.md" }
        ],
      },
      {
        text: "Troubleshooting",
        items: [
            { text: "Pipeline", link: "/troubleshooting/pipeline.md" },
            { text: "Terraform", link: "/troubleshooting/terraform.md" },
            { text: "Renovate", link: "/troubleshooting/renovate.md" }
        ],
      },
    ],
  },

  markdown: {
    config: (md) => {
      let counter = [0, 0, 0];
      md.core.ruler.push("custom_numbering", function (state) {
        counter = [0, 0, 0];
        state.tokens.forEach((token, idx) => {
          if (token.type === "heading_open") {
            const level = parseInt(token.tag[1]);
            if (level >= 1 && level <= 3) {
              counter[level - 1]++;
              for (let i = level; i < 3; i++) counter[i] = 0;
              const headingIndex = counter.slice(0, level).join(".");
              const inline = state.tokens[idx + 1];
              inline.content = `${headingIndex} ${inline.content}`;
            }
          }
        });
      });
    },
  },

  vite: {
    plugins: [
      SearchPlugin({
        previewLength: 50,
        buttonLabel: "Suche",
        placeholder: "Dokumentation durchsuchen...",
        tokenize: "full",
        //indexOptions: defaultOptions, // oder weglassen
      }),
    ],
  },
});
