import type { Pillar } from '../types';

export const uiUxFrictionOverhaul: Pillar = {
  slug: 'ui-ux-friction-overhaul',
  name: 'UI/UX & Friction Overhaul',
  short: 'UI/UX Overhaul',
  icon: 'MousePointerClick',
  teaser: 'Find where users give up, modernise the old interface and rebuild onboarding so new users reach value.',
  hero: {
    eyebrow: 'UI/UX and friction',
    headline: 'Find where users give up, then fix it',
    lede: 'Axiom watches how real people use your product. Session recordings show what they do on screen, and funnels count how many people reach each step. We use tools such as Hotjar and LogRocket to find the exact steps where people give up. Then we modernise the old interface and rebuild onboarding.',
  },
  contrast: [
    {
      topic: 'Finding problems',
      oldWay: 'The team debates where users struggle, and the loudest opinion in the room decides what gets fixed.',
      axiom: 'Session recordings and funnels in Hotjar or LogRocket show where users give up, step by step.',
    },
    {
      topic: 'Old interface',
      oldWay: 'The interface has been patched for years, and every new feature makes it harder to use.',
      axiom: 'We modernise the interface screen by screen, starting where the recordings show the most people leaving.',
    },
    {
      topic: 'Onboarding',
      oldWay: 'New users land on an empty screen and a long form, then drift away before they see any value.',
      axiom: 'Onboarding is rebuilt so a new user is led to the part of the product that is useful to them.',
    },
    {
      topic: 'Support questions',
      oldWay: 'Support tickets pile up with questions the interface should have answered.',
      axiom: 'Questions that keep coming back are traced to the screen that caused them and fixed there.',
    },
    {
      topic: 'Design decisions',
      oldWay: 'Design changes ship on opinion, and nobody checks whether they helped.',
      axiom: 'Each change is checked against the same funnels, so you can see whether users still give up at that step.',
    },
  ],
  deliverables: [
    {
      title: 'Drop-off map',
      text: 'A map of your product’s main customer journeys showing, step by step, where users give up. It is built from session recordings and funnels in Hotjar or LogRocket.',
    },
    {
      title: 'Recording review',
      text: 'Written findings from watching real sessions: what users tried to do, where they hesitated and what stopped them, with the clips that show it.',
    },
    {
      title: 'Prioritised fix list',
      text: 'A ranked list of changes, ordered by how many users each one affects and how hard it is to build, so you fix the biggest leaks first.',
    },
    {
      title: 'Modernised interface',
      text: 'Updated screens for your old interface, designed and built to match your brand, so the product looks and behaves like current software.',
    },
    {
      title: 'New onboarding flow',
      text: 'A rebuilt first-run experience that takes a new user from sign-up to the first thing of value, with clear steps and no dead ends.',
    },
    {
      title: 'Design and handover pack',
      text: 'The designs, the reusable screen parts and the measurement set-up, documented and handed to your team in the 30-day sovereign handover.',
    },
  ],
  caseStudies: [
    {
      kind: 'worked-example',
      title: 'Worked example: finding and fixing drop-off in an older product',
      problem: 'A company’s software has an old interface and a sign-up process that some new users never finish. Nobody can say at which step they leave, or why.',
      build: 'Axiom sets up session recordings and funnels in Hotjar or LogRocket, reviews real sessions, maps where users give up, then redesigns the worst screens and rebuilds onboarding, in that order.',
      result: 'The client is left holding a drop-off map, written findings, a ranked fix list, the redesigned screens, a new onboarding flow and the measurement set-up to track them.',
      stack: ['Hotjar', 'LogRocket'],
    },
  ],
  faq: [
    {
      q: 'How does it start?',
      a: 'With a stack audit of your product and the tools around it. If you go ahead, weeks 1 to 2 set up recordings and funnels, so we watch real usage before changing anything. We ask for an executive sponsor.',
    },
    {
      q: 'Do we need to replace our product?',
      a: 'No. We modernise the interface you have, screen by screen, and build onboarding on top of it, starting with the screens where recordings show the most people leaving.',
    },
    {
      q: 'What happens to our users’ data?',
      a: 'Session recordings can capture what users do on screen. Before recording starts, we agree with you what is recorded and what is masked, in line with the data policy written in discovery.',
    },
    {
      q: 'Who owns it at the end?',
      a: 'You do. The designs, findings and measurement set-up pass to your team in the 30-day sovereign handover, which means you own and run everything we built.',
    },
  ],
  seo: {
    title: 'UI/UX overhaul: fix where users give up',
    description: 'Axiom finds where users give up using session recordings and funnels, modernises your old interface and rebuilds onboarding so new users reach value.',
  },
};
