/* Growstack AI — portfolio company details.
   Edit this file to update company content (team sizes, links, copy).
   Everything here is shown in the full-screen company view opened from the portfolio cards.
   Logos are the companies' own marks (from their websites).
   CEO photos are optional: without `photo`, the CEO's initials are shown instead.
   Accent colours are solid (no gradients) and each passes contrast with the light text used on them. */
window.GROWSTACK_COMPANIES = {
  turgo: {
    index: '01',
    logo: 'assets/img/logos/turgo.svg',
    name: 'Turgo.ai',
    category: 'AI Revenue Automation',
    headline: 'AI agents that accelerate business growth.',
    description:
      'Turgo.ai is an AI-powered B2B marketing and revenue automation platform that uses intelligent AI agents to automate lead generation, multichannel outreach, campaign management and customer acquisition to accelerate business growth.',
    capabilities: ['Automated lead generation', 'Multichannel outreach', 'Campaign management', 'Customer acquisition'],
    ceo: { name: 'Pallav Tamaskar', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/pallavtamaskar/', photo: 'assets/img/ceo-pallav.jpg' },
    team: 12,
    website: 'https://turgo.ai/',
    accent: '#1E2A44', // deep navy
  },
  b2bdata: {
    index: '02',
    logo: 'assets/img/logos/b2bdata.svg',
    name: 'B2BData.tech',
    category: 'B2B Data Intelligence',
    headline: 'Find the right people. Unlock the right opportunities.',
    description:
      'B2BData.tech is a B2B data intelligence and enrichment platform that helps businesses discover companies, identify decision-makers, enrich contact information and build targeted prospecting lists.',
    capabilities: ['Company discovery', 'Decision-maker identification', 'Contact data enrichment', 'Targeted prospecting lists'],
    ceo: { name: 'Srikanth Inuganti', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/srikanth-inuganti-032188173/', photo: 'assets/img/ceo-srikanth.jpg' },
    team: 3,
    website: 'https://b2bdata.tech/',
    accent: '#34503D', // muted forest green
  },
  pipey: {
    index: '03',
    logo: 'assets/img/logos/pipey.svg',
    name: 'Pipey',
    category: 'Integration Infrastructure',
    headline: 'Connect everything. Automate anything.',
    description:
      'Pipey is an integration platform that connects applications, APIs and services, enabling seamless automation, data synchronisation and streamlined workflows across multiple systems.',
    capabilities: ['Application and API connections', 'Automated workflows', 'Data synchronisation', 'Connected business systems'],
    ceo: { name: 'Nagaraj Manne', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/nagaraj-manne-17168965/', photo: 'assets/img/ceo-nagaraj.jpg' },
    team: 4,
    website: 'https://pipey.tech/',
    accent: '#3E5068', // slate blue
  },
  voicecab: {
    index: '04',
    logo: 'assets/img/logos/voicecab.svg', logoTile: true, // the mark is already a filled app tile
    name: 'VoiceCab',
    category: 'AI Voice Calling',
    headline: 'Conversations that move businesses forward.',
    description:
      'VoiceCab is an AI-powered voice calling platform that automates human-like conversations, handles customer queries, qualifies leads and streamlines inbound and outbound calling operations.',
    capabilities: ['AI-powered voice calling', 'Customer query handling', 'Lead qualification', 'Inbound and outbound calling operations'],
    ceo: { name: 'Neerja Bhatia', title: 'Chief Executive Officer', linkedin: 'https://www.linkedin.com/in/neerjaarorabhatia/', photo: 'assets/img/ceo-neerja.jpg' },
    team: 3,
    website: 'https://voicecab.tech/',
    accent: '#6E5233', // warm bronze
  },
};
