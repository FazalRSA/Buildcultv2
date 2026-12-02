import type { Pillar } from '../types';

export const aiProductDevelopment: Pillar = {
  slug: 'ai-product-development',
  name: 'AI Product Development',
  short: 'AI Product',
  icon: 'Boxes',
  teaser: 'AI built into your software product, working on your own data and doing a job your customers already pay for.',
  hero: {
    eyebrow: 'AI product development',
    headline: 'AI inside your product, doing real work for customers',
    lede: 'We build AI into your software product, so it does a job inside the product. The feature looks up the right records in your own data before it answers, a method called RAG. It is a job your customers already pay for.',
  },
  contrast: [
    {
      topic: 'Starting point',
      oldWay: 'A chat box is bolted onto the side of the product, and customers are left to work out what to ask it.',
      axiom: 'The feature starts from a job customers already do in the product, and the AI does that job.',
    },
    {
      topic: 'Data',
      oldWay: 'A generic chat wrapper answers from general knowledge, so it knows nothing about the customer’s own records.',
      axiom: 'The model looks up the customer’s own records before it answers, so every answer is specific to them.',
    },
    {
      topic: 'Finding answers',
      oldWay: 'Documents are searched by keyword, so a question worded differently finds nothing.',
      axiom: 'A vector database, a store that finds passages by meaning, brings back the right record whatever the wording.',
    },
    {
      topic: 'Running cost',
      oldWay: 'Nobody tracks token cost, what each model call costs, until the bill arrives and the feature is already live.',
      axiom: 'Token cost is designed in from the start: each call is measured, capped and reported.',
    },
    {
      topic: 'Interface',
      oldWay: 'The result lands in a generic chat window that looks nothing like the rest of the product.',
      axiom: 'A custom interface in Streamlit or React fits the product and shows the result where the user already works.',
    },
  ],
  deliverables: [
    {
      title: 'Lookup before answering',
      text: 'The lookup that finds the right passages in your data before the model answers. We build it, tune it and test it, so answers rest on your records.',
    },
    {
      title: 'Search by meaning',
      text: 'We choose and set up the store that lets the model search by meaning, load your data into it, and put in place the process that keeps it current as your data changes.',
    },
    {
      title: 'Cost per answer, capped',
      text: 'We measure what each feature costs per call, set limits, and match the model to the task. You can see the cost beside the usage, so growth does not bring surprises.',
    },
    {
      title: 'Custom interfaces',
      text: 'Streamlit builds working data screens quickly in Python. React is the standard toolkit for product front ends. We use whichever fits, so the feature looks like your product.',
    },
    {
      title: 'Product data pipeline',
      text: 'We connect the feature to the data it needs: documents, records and history. The data is cleaned, split into passages and loaded, with a plan for how it stays up to date.',
    },
    {
      title: 'Handover to your engineers',
      text: 'Your engineers are shown how the feature works and how to change it. You receive the code, the data pipeline and a written guide, and your team runs it from then on.',
    },
  ],
  caseStudies: [
    {
      kind: 'deployment',
      title: 'Asynchronous Competitor Analysis',
      problem: 'Comparing competitors means visiting their pages, reading them and writing up the differences. It is slow work, and it tends to wait until someone has the time.',
      build: 'A web scraper gathers competitor pages. A language model reads them and compares them. The team reads the result in a custom Streamlit front end. It runs asynchronously: in the background, so the analysis is waiting when someone needs it.',
      result: 'A working internal tool. Competitor pages are gathered and compared in the background, and the analysis waits in a screen the team can open whenever they need it.',
      stack: ['Web scraper', 'Language model', 'Streamlit'],
    },
  ],
  faq: [
    {
      q: 'Can our own engineers run it afterwards?',
      a: 'Yes. The engagement starts with a stack audit of your product and data, and Axiom builds alongside your engineers and trains them. The 30-day sovereign handover begins in week 10, and after it you own and run everything.',
    },
    {
      q: 'Why not just add a chat assistant?',
      a: 'A chat box answers from general knowledge and cannot see your customers’ records. A feature built on your product’s own data does a specific job inside the workflow, which is the work customers already pay you for.',
    },
    {
      q: 'How do you keep model costs under control?',
      a: 'We measure the cost of each call for each feature from the first prototype. Then we set limits, choose models to suit the task and report cost beside usage, so there are no surprises after launch.',
    },
    {
      q: 'Do you build in Streamlit or React?',
      a: 'Both. Streamlit suits internal tools and early versions that must work quickly. React suits screens your customers use every day. The stack audit settles which fits, and prototyping runs in weeks 3 to 6.',
    },
  ],
  seo: {
    title: 'AI product development for software companies',
    description: 'We build AI features into your software product: RAG on your own data, vector search, token cost control and custom Streamlit or React interfaces.',
  },
};
