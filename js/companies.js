/* Growstack AI — portfolio company details.
   Edit this file to update company content (team sizes, links, copy).
   Everything here is shown in the full-screen company view opened from the portfolio cards.
   Logos are the companies' own marks (from their websites).
   CEO photos are optional: without `photo`, the CEO's initials are shown instead.
   Accent colours are solid (no gradients) and each passes contrast with the light text used on them. */
window.GROWSTACK_COMPANIES = {
  turgo: {
    index: '01',
    logo: '/assets/img/logos/turgo.svg',
    name: 'Turgo.ai',
    category: 'AI Marketing & Revenue Engine',
    headline: 'Big-company autonomous marketing for B2B SaaS and services.',
    description:
      'An AI marketing and revenue engine for B2B SaaS and services. It builds your ideal customer profile and campaigns from your website, reaches buyers on LinkedIn, email, WhatsApp and ads, and follows up until the meeting is booked — with your approval on every message.',
    capabilities: [
      'Customer profile & campaigns',
      'LinkedIn, email, WhatsApp, ads',
      'Replies & meetings booked',
      'You approve every message',
    ],
    steps: [
      { title: 'Learns your business', text: 'your buyers, message and voice, from your website.' },
      { title: 'Runs every channel', text: 'email, LinkedIn, WhatsApp, content and paid ads.' },
      { title: 'Books the meeting', text: 'replies handled, follow-ups sent, your CRM kept up to date.' },
    ],
    facts: [
      { label: 'Built for', value: 'B2B SaaS and services companies' },
      { label: 'Channels', value: 'LinkedIn, email, WhatsApp, ads' },
      { label: 'Integrations', value: 'HubSpot, Salesforce, Gmail, Slack, Teams' },
      { label: 'Approach', value: 'AI-run, human-approved' },
      { label: 'Offices', value: 'Hyderabad, New York, Raleigh' },
      { label: 'Security', value: 'ISO 27001 · ISO 42001 · GDPR compliant' },
    ],
    ceo: { name: 'Pallav Tamaskar', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/pallavtamaskar/', photo: '/assets/img/ceo-pallav.jpg' },
    team: 15,
    established: 'Aug 2024',
    website: 'https://turgo.ai/',
    accent: '#1E2A44', // deep navy
  },

  b2bdata: {
    index: '02',
    logo: '/assets/img/logos/b2bdata.svg',
    name: 'B2BData.tech',
    category: 'B2B Data Intelligence',
    headline: 'Find the right people. Unlock the right opportunities.',
    description:
      'B2BData.tech is a B2B data intelligence and enrichment platform that helps businesses discover companies, identify decision-makers, enrich contact information and build targeted prospecting lists.',
    capabilities: ['Company discovery', 'Decision-maker identification', 'Contact data enrichment', 'Targeted prospecting lists'],
    ceo: { name: 'Srikanth Inuganti', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/srikanth-inuganti-032188173/', photo: '/assets/img/ceo-srikanth.jpg' },
    team: 3,
    established: 'Jun 2026',
    website: 'https://b2bdata.tech/',
    accent: '#34503D', // muted forest green
  },

  voicecab: {
    index: '03',
    logo: '/assets/img/logos/voicecab.svg', logoTile: true, // the mark is already a filled app tile
    name: 'VoiceCab',
    category: 'AI Voice Calling',
    headline: 'Conversations that move businesses forward.',
    description:
      'VoiceCab is an AI-powered voice calling platform that automates human-like conversations, handles customer queries, qualifies leads and streamlines inbound and outbound calling operations.',
    capabilities: ['AI-powered voice calling', 'Customer query handling', 'Lead qualification', 'Inbound and outbound calling operations'],
    ceo: { name: 'Anudeep Devata', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/devata1989/', photo: '/assets/img/lego-anudeep.jpg' },
    team: 3,
    established: 'Aug 2026',
    website: 'https://voicecab.tech/',
    accent: '#6E5233', // warm bronze
  },

  pipey: {
    index: '04',
    logo: '/assets/img/logos/pipey.svg',
    name: 'Pipey',
    category: 'Integration Infrastructure',
    headline: 'Connect everything. Automate anything.',
    description:
      'Pipey is an integration platform that connects applications, APIs and services, enabling seamless automation, data synchronisation and streamlined workflows across multiple systems.',
    capabilities: ['Application and API connections', 'Automated workflows', 'Data synchronisation', 'Connected business systems'],
    ceo: { name: 'Nagaraj Manne', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/nagaraj-manne-17168965/', photo: '/assets/img/ceo-nagaraj.jpg?v=2' },
    team: 4,
    established: 'Sep 2026',
    website: 'https://pipey.tech/',
    accent: '#3E5068', // slate blue
  }
};
