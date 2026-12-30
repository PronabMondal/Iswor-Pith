import { config, fields, collection } from "@keystatic/core";

const hasGitHubApp = Boolean(process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG);

export default config({
  storage: hasGitHubApp
    ? {
        kind: "github",
        repo: "PronabMondal/Iswor-Pith",
      }
    : {
        kind: "local",
      },
  ui: {
    brand: {
      name: "ISWOR Editorial",
    },
  },
  collections: {
    posts: collection({
      label: "Reflections & Blog",
      slugField: "title",
      path: "content/blog/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({
          name: {
            label: "Title",
            validation: { isRequired: true },
          },
        }),
        publishedDate: fields.date({
          label: "Publish Date",
          defaultValue: { kind: "today" },
          validation: { isRequired: true },
        }),
        author: fields.text({
          label: "Author",
          defaultValue: "Swami Iswaranand Prabhuji Maharaj",
          validation: { isRequired: true },
        }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "Spiritual Reflections", value: "Spiritual Reflections" },
            { label: "Satsang Notes", value: "Satsang Notes" },
            { label: "Philosophy & Dharma", value: "Philosophy & Dharma" },
            { label: "Seva & Service", value: "Seva & Service" },
          ],
          defaultValue: "Spiritual Reflections",
        }),
        excerpt: fields.text({
          label: "Short Excerpt",
          description: "A 1–2 sentence summary shown in previews and search cards.",
          multiline: true,
          validation: { isRequired: true },
        }),
        coverImage: fields.image({
          label: "Cover Image (Optional)",
          directory: "public/images/blog",
          publicPath: "/images/blog/",
        }),
        draft: fields.checkbox({
          label: "Save as Draft (hide from public site)",
          defaultValue: false,
        }),
        content: fields.document({
          label: "Article Content",
          formatting: true,
          dividers: true,
          links: true,
          images: {
            directory: "public/images/blog",
            publicPath: "/images/blog/",
          },
        }),
      },
    }),
  },
});
