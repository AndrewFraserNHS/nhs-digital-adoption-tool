import { ASSESSMENT_COMPONENTS, type AssessmentComponent } from '@data/components';

/**
 * The two phase shapes the Default Action Library Review can show. v1 is the live app's
 * ASSESSMENT_COMPONENTS. v2 is the proposed realignment: Benefits splits into Benefit Management
 * and Benefit Realisation, and components move phase. Only the review tool uses v2.
 */
export type PhaseVersion = 'v1' | 'v2';

const BENEFIT_LENSES = ['Process and Sustainment', 'Planning and Risk'];

function existing(id: string, phase: number, label?: string): AssessmentComponent {
  const component = ASSESSMENT_COMPONENTS.find((candidate) => candidate.id === id);
  if (!component) {
    throw new Error(`Unknown component: ${id}`);
  }
  return { ...component, phase, label: label || component.label };
}

const V2_COMPONENTS: AssessmentComponent[] = [
  existing('vision', 1),
  existing('case_for_change', 1),
  existing('sponsorship', 1),
  {
    id: 'benefit_management',
    label: 'Benefit Management',
    lenses: BENEFIT_LENSES,
    phase: 1,
    target: 3,
  },
  existing('risk_management', 1, 'Adoption Risks & Barriers'),
  existing('stakeholder', 2),
  existing('change_impact', 2),
  existing('change_network', 2),
  existing('resistance', 2),
  existing('process_change', 3),
  existing('skills_learning', 3),
  existing('capability', 3),
  existing('cm_readiness', 3),
  existing('org_maturity', 3),
  existing('change_adoption', 4),
  existing('reinforcement', 4),
  existing('transfer_bau', 5),
  {
    id: 'benefit_realisation',
    label: 'Benefit Realisation',
    lenses: BENEFIT_LENSES,
    phase: 5,
    target: 5,
  },
];

export const COMPONENTS_BY_VERSION: Record<PhaseVersion, AssessmentComponent[]> = {
  v1: ASSESSMENT_COMPONENTS,
  v2: V2_COMPONENTS,
};

/** Every component either version can show - the review state holds all of them. */
export const LIBRARY_COMPONENTS: AssessmentComponent[] = [
  ...ASSESSMENT_COMPONENTS,
  ...V2_COMPONENTS.filter(
    (component) => !ASSESSMENT_COMPONENTS.some((candidate) => candidate.id === component.id)
  ),
];

export const V2_PHASE_NAMES: Record<number, string> = {
  1: 'Strategic Foundation',
  2: 'Engagement, Insight and Impact',
  3: 'Design and Enable',
  4: 'Adopt and Sustain',
  5: 'Realise Value',
};
