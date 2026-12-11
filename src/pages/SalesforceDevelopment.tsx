import React from 'react';
import { Code, LayoutDashboard, Workflow, Link2, Globe, Boxes } from 'lucide-react';
import IntegrationPage from '@/components/layout/IntegrationPage';

const SalesforceDevelopment = () => (
  <IntegrationPage
    path="/salesforce-development"
    seoTitle="Salesforce Development Services: Apex, LWC and Flow"
    seoDescription="Custom Salesforce development: Apex, Lightning Web Components, portals, apps and API integrations, built by a senior certified developer at a fixed price."
    name="Salesforce Development Services"
    schemaDescription="Custom Salesforce development: Apex, Lightning Web Components, Flow automation, portals on Salesforce, custom apps and API integrations with other systems."
    subtitle="When settings and standard features are not enough, we build the rest: Apex, Lightning Web Components, portals, custom apps and integrations."
    intro={[
      'Most Salesforce needs can be met with configuration. Some cannot: a process with rules of its own, a screen your team will actually use, a portal for your customers, or a system that has to exchange data with Salesforce.',
      'That is the work we do. A senior certified developer scopes it, builds it and tests it. If a standard feature or a simple Flow would do the job, we will tell you that instead of writing code.',
    ]}
    problems={[
      'Requests your admin cannot solve with settings or Flow',
      'Staff clicking through several screens, or a second system, to finish one task',
      'Customers or partners emailing you for information that is already in Salesforce',
      'Data copied by hand between Salesforce and your other systems',
      'Old automation nobody wants to touch because nobody knows what it does',
    ]}
    gridHeading="What we build in Salesforce"
    grids={[
      {
        items: [
          { icon: <Code size={26} />, title: 'Apex', description: 'Business logic, scheduled jobs and batch processing for rules that are too complex or too high in volume for Flow.' },
          { icon: <LayoutDashboard size={26} />, title: 'Lightning Web Components', description: 'Screens built around how your team works, so a task takes one step on the record instead of several pages.' },
          { icon: <Workflow size={26} />, title: 'Flow automation', description: 'Approvals, reminders, renewals and updates that run by themselves, built so your admin can maintain them.' },
          { icon: <Link2 size={26} />, title: 'API integrations', description: 'Salesforce connected to other systems. We have delivered QuickBooks Online, Recurly, Moodle and Microsoft 365.' },
          { icon: <Globe size={26} />, title: 'Portals', description: 'Pages where customers or students sign in and see their own Salesforce data, and only their own.' },
          { icon: <Boxes size={26} />, title: 'Custom apps', description: 'Complete apps that run inside Salesforce. We build our own too: DealPulse and GroundTruth.' },
        ],
      },
    ]}
    caseStudy={{
      heading: 'Lakewood University, Ohio',
      text: 'Every new student needed a Microsoft 365 account, and someone created each one by hand in the Microsoft Admin Center. We built a button on the student record in Salesforce that does all of it: username, license, a unique password, the welcome email and an audit log.',
      results: [
        'Several manual steps became one click on the record staff already use',
        'Built, tested and live in three working days',
        '1,613 inactive records found still holding licensed accounts that can be reclaimed',
      ],
      path: '/case-studies/one-click-microsoft-365-provisioning-from-salesforce',
    }}
    steps={[
      ['A 30-minute call', 'You show us the problem. We tell you whether it needs code, a Flow or just a setting.'],
      ['A written scope', 'You get what will be built, a fixed price and a delivery date before any work starts.'],
      ['Build in a sandbox', 'Nothing is developed in your live org. We write automated tests along with the code.'],
      ['Your team tests it', 'The people who will use it try it with real scenarios, and we fix what they find.'],
      ['Go live', 'We deploy to production and check that it works there.'],
    ]}
    faqs={[
      { q: 'What does a Salesforce developer do?', a: 'A Salesforce developer builds what the standard product does not include: business logic in Apex, custom screens in Lightning Web Components, and connections between Salesforce and other systems. An administrator configures Salesforce. A developer extends it.' },
      { q: 'Do I need Flow or Apex?', a: 'Start with Flow. It handles most automation, and your admin can maintain it without a developer. Apex is the better choice for large data volumes, complicated logic, calls to other systems that need careful error handling, or work that has to run on a schedule across many records.' },
      { q: 'How much does custom Salesforce development cost?', a: 'It depends on the scope, so we do not publish a rate. After a free 30-minute call you get a written scope with a fixed price and a delivery date, and no work starts until you agree to it.' },
      { q: 'How long does a project take?', a: 'A typical integration takes 7 to 10 days. The Microsoft 365 build for Lakewood University was live in three working days. Larger apps and portals take longer, and you get the date in writing before we start.' },
      { q: 'Can you work on code another developer wrote?', a: 'Yes. We read what is there first and explain what it does in plain language. Then you can decide whether to fix it, replace it or leave it alone.' },
      { q: 'How do you avoid breaking our live org?', a: 'We build and test in a sandbox, never directly in production. Salesforce also requires automated tests to cover at least 75% of Apex code before it can be deployed, and your own team checks the result before go-live.' },
    ]}
    links={[
      { label: 'Hire a Salesforce consultant', path: '/salesforce-consultant' },
      { label: 'Salesforce QuickBooks integration', path: '/salesforce-quickbooks-integration' },
      { label: 'See all case studies', path: '/case-studies' },
    ]}
    cta={{
      heading: 'Need something built in Salesforce?',
      subheading: "Tell us what you are trying to do. We'll say whether it needs code at all, and what it would take to build.",
      buttonText: 'Talk to a Salesforce developer',
    }}
  />
);

export default SalesforceDevelopment;
