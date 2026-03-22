# Strapi Plugin Content Label(s)

Define labels, descriptions and placeholders for **Content-Type** (and **Components**) fields using `i18n` translation files

## 📦 Installation

```sh
npm install strapi-plugin-content-labels
```

## 🚀 Getting Started

Install dependencies:

```
pnpm install
```

Develop locally:

```sh
pnpm run watch
```

Run tests:

```sh
pnpm run test
```

Compile the project:

```
pnpm run build
```

## ⚙️ Configuration

Enable the plugin from `./config/plugins.{js,ts}`

```ts
const config = ({ env }) => ({
  // ...
  'content-labels': {
    enabled: true,
    config: {
      i18nDir: './src/translations',
      locale: 'fr',
      contentTypes,
      components
    }
  }
});

export default config;
```

## 📄 License

```
Copyright (c) 2026 Damien Chazoule

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
```
