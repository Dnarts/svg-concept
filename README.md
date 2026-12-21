# Draw SVG Concept 1.6.1

Draw SVG Concept turns selected text into a square WebP illustration and inserts it above the cursor line. It supports OpenAI and Google Gemini on Obsidian 1.11.4 or later.

## Installation and setup

1. Extract the svg-concept folder into your vault's .obsidian/plugins directory. When updating, preserve data.json and your existing attachments.
2. Reload Obsidian and enable Draw SVG Concept under Community plugins.
3. Open Settings → Draw SVG Concept. Choose a provider, select an Obsidian secret for its API key and choose a model. Configure secrets on each device. The default is Gemini Helium (low). OpenAI uses GPT-6.1 Terra (none). Select Custom ID… under either provider to enter another model. Custom IDs must support the provider's text generation API and the requested reasoning level.
4. Set **Embed width (px)** and **WebP size (px)** independently. The defaults are 124 px for the embed and 256 px for the file. Both accept whole numbers from 16 to 1024. The first sets the width in Markdown. The second sets the actual side length of the square file. For more detail when zooming, increase WebP size while keeping the embed width unchanged. Changes apply only to future illustrations.

## Prompts

Choose Textbook illustration for recognizable scenes on dark pages, Editorial illustration for richer detail, or Color silhouette for a simple visual metaphor. Edit each prompt independently. Changes save automatically. Reset restores only the selected preset after confirmation. A blank field uses its built-in prompt.

The provider receives your prompt and the selected text as a separate JSON field named selection. Keep secrets out of both. API charges may apply, even if insertion fails. Model labels show the requested reasoning level. Minimal and low can still use reasoning tokens.

## Use

Select a continuous passage of up to 16,000 characters in Markdown editing mode. Use the ribbon, context menu or the command **Draw SVG Concept: Create illustration from selection**. You can assign it to a hotkey or mobile toolbar. Avoid YAML properties, code and HTML blocks. The image goes above the exact cursor line, including inside a multiline paragraph or list. A standalone embed may split a Markdown block.

Keep the note open in editing mode. The request uses the text selected at launch. Move the cursor in the same editor to choose the destination. When the file is ready, the plugin uses the current cursor line or the last known position if the cursor is unavailable. Closing the source editor or changing notes cancels insertion. Only one request per note can run at a time. The timeout is 150 seconds. The plugin validates static SVG, rasterizes it locally and saves a lossless WebP in the attachments folder. It does not save the SVG. Undo removes the embed but leaves the attachment.

Example embed: `![[svg-concept-example.webp|124]]`

Static SVG validation was adapted from lessonl/lessonl-app. See THIRD-PARTY.txt for bundled dependencies.

## Build and verify

Use Node.js 22 or later. Run `npm ci --ignore-scripts`, `npm run build`, then `npm test`. Run `git diff --exit-code -- main.js` to check reproducibility.

The source modules were split from the 1.6.1 JavaScript distribution. They share a scope and retain the original bundled names and formatting. The build concatenates them in dependency order. The Lezer and WebP library code is included in src/lezer.js and src/webp.js. See THIRD-PARTY.txt for notices.

## Network access

This plugin requires an external API account and an internet connection. On generation it sends the selected text and active prompt to api.openai.com or generativelanguage.googleapis.com, authenticated with the selected provider's key. The plugin stores the secret name in settings. Custom prompts are saved in the vault. Avoid sending private content. See the [OpenAI privacy policy](https://openai.com/policies/privacy-policy/) and [Google privacy policy](https://policies.google.com/privacy).
