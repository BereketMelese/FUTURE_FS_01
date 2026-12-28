const caseStudies = [
  {
    id: 'debtor-case-study', slug: 'debtor', title: 'Debtor Bot', intro: 'I built a Telegram bot that gives merchants a digital way to register customer debts and track payments.',
    facts: [['Platform', 'Telegram bot + Mini App'], ['Stack', 'Python · SQLite'], ['Focus', 'Shop credit records']],
    blocks: [
      { label: 'Context', title: 'Credit records need to be easy to find and update.', text: 'I built Debtor Bot for merchants who need a digital record of customer debts and repayments. The Amharic interface keeps the current balance and recent activity visible together.' },
      { label: 'Workflow', title: 'From balance to the next action.', text: 'The Mini App screen shows the current balance, quick actions for adding credit or a payment, and a recent transaction list.', flow: ['Open shop ledger', 'Record credit or payment', 'Review balance and history'] },
      { label: 'Engineering', title: 'A small, practical stack.', text: 'The project uses Python and SQLite, with a Telegram Mini App for the ledger interface shown here. Merchants can add a debt, record a payment, and review the resulting balance and history.' },
    ], note: 'Built to help merchants keep track of what customers owe and repay.', caption: 'Mini App ledger view · supplied project screenshot',
  },
  {
    id: 'bloom-case-study', slug: 'bloom', title: 'Bloom', intro: 'I developed features across a social productivity app, from saved posts and feed interactions to backend cleanup and notifications.',
    facts: [['Platform', 'Web app'], ['Stack', 'React · Express · MongoDB'], ['Focus', 'Social productivity']],
    blocks: [
      { label: 'Context', title: 'Progress is easier to share when it has a home.', text: 'Bloom brings goals, tasks, and reflections into a social feed. People can follow each other and interact through likes, comments, and bookmarks.' },
      { label: 'Workflow', title: 'From a post to a conversation.', text: 'I added bookmarking with a dedicated page and API endpoint. The app also supports authentication, profiles, multiple feed sort modes, and comment threads.', flow: ['Share a goal', 'Find it in the feed', 'Follow the discussion'] },
      { label: 'Engineering', title: 'Real-time behavior across the stack.', text: 'I improved notification handling and socket connection resolution, tightened CSRF and cookie settings, and updated post deletion to clean up related comments, interactions, and notifications. The app uses React, Express, MongoDB, and Socket.IO.' },
    ], note: 'My commits cover bookmarking, notification behavior, security settings, and post cleanup.', caption: 'Bloom interface · repository project preview',
  },
  {
    id: 'gocart-case-study', slug: 'gocart', title: 'GoCart', intro: 'I extended an open-source ecommerce storefront with user lifecycle integration and related API work.',
    facts: [['Platform', 'Web storefront'], ['Stack', 'Next.js · Tailwind CSS'], ['Focus', 'User integration']],
    blocks: [
      { label: 'Context', title: 'An open-source storefront as the foundation.', text: 'GoCart began from the GreatStack QuickCart storefront. The existing shopping UI provides a responsive product browsing experience; my work in this repository extends the integration behind it.' },
      { label: 'Workflow', title: 'Connecting user events to app functions.', text: 'My commits added an Inngest API route for user functions and corrected lifecycle event names, including the event used for user deletion. The storefront still provides the customer-facing browsing flow.', flow: ['User event', 'Inngest route', 'User function'] },
      { label: 'Engineering', title: 'Extending a template carefully.', text: 'The base UI uses Next.js and Tailwind CSS. I added an Inngest API route for user functions and corrected webhook event names and a user model reference. The storefront design originated in the GreatStack template.' },
    ], note: 'My changes focus on user integration; the shopping UI began from the QuickCart template.', caption: 'GoCart home page · captured from the live site',
  },
  {
    id: 'ecommerce-case-study', slug: 'ecommerce', title: 'Ecommerce Project', intro: 'I built and tested shopping flows across a React storefront, from product search and cart updates to checkout and tracking screens.',
    facts: [['Platform', 'Web app'], ['Stack', 'React · Vite · React Router'], ['Focus', 'Shopping flows']],
    blocks: [
      { label: 'Context', title: 'Shopping involves more than a product grid.', text: 'This project brings catalog browsing, cart updates, delivery choices, payment summary, order history, and tracking into one frontend.' },
      { label: 'Workflow', title: 'A connected path from search to order.', text: 'My commits added add-to-cart feedback, improved search and cart state, and connected checkout and delivery-option updates. The app also includes orders and package-tracking routes.', flow: ['Find a product', 'Update the cart', 'Review checkout'] },
      { label: 'Engineering', title: 'A frontend built around an API contract.', text: 'I added Vitest and React Testing Library coverage for catalog rendering, product actions, and money formatting. The React app expects a separate REST API on port 3000; the screenshot uses the repository’s sample data.' },
    ], note: 'My commits cover cart, checkout, delivery, and tests. A separate API server is needed for the complete local flow.', caption: 'Product catalog · rendered with repository sample data',
  },
];
export default caseStudies;
