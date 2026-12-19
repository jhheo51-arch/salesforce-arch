module.exports = {
  salesforceSidebar: [
    'intro',
    'learning-path',
    'validation-roadmap',
    {
      type: 'category',
      label: 'Marketing Cloud Engagement',
      link: { type: 'doc', id: 'mce/overview' },
      items: [
        'mce/overview',
        'mce/audience-data-and-query-activities',
        'mce/synthetic-audience-sql-lab',
        'mce/consent-and-suppression',
        'mce/journey-entry-and-reentry',
        'mce/automation-studio-runbook',
        'mce/not-sent-diagnosis',
      ],
    },
    { type: 'category', label: 'Salesforce Platform', link: { type: 'doc', id: 'platform/overview' }, items: ['platform/overview', 'platform/aurora-voc-implementation-evidence', 'platform/flow-fault-paths'] },
    { type: 'category', label: 'Financial Services Cloud', link: { type: 'doc', id: 'fsc/overview' }, items: ['fsc/overview', 'fsc/household-relationships'] },
    { type: 'category', label: 'AI & Agentforce', link: { type: 'doc', id: 'agentforce/overview' }, items: ['agentforce/overview', 'agentforce/aurora-care-agent-implementation', 'agentforce/evaluation-plan'] },
    { type: 'category', label: 'Tableau & CRM Measurement', link: { type: 'doc', id: 'tableau/overview' }, items: ['tableau/overview', 'tableau/campaign-lift'] },
  ],
};
