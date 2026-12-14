import { describe, expect, it } from 'vitest';

import { initializeStore } from './adoptionState';
import { syncBenefitsDerivedContent } from './benefitsAutomation';

describe('syncBenefitsDerivedContent', () => {
  it('SHOULD map actions to benefits lenses and creates named outcomes', () => {
    // arrange
    const store = initializeStore({
      currentDraft: {
        benefits: {
          'Planning and Risk': {
            score: 1,
            rationale: '',
            evidence: '',
            actions: [],
          },
          'Process and Sustainment': {
            score: 1,
            rationale: '',
            evidence: '',
            actions: [],
          },
        },
      },
      objectives: {},
    });

    // act
    const nextStore = syncBenefitsDerivedContent(store);
    const planningEntry = nextStore.currentDraft.benefits['Planning and Risk'];
    const processEntry = nextStore.currentDraft.benefits['Process and Sustainment'];

    // assert
    expect(
      planningEntry.actions.some(
        (action) =>
          action.text.includes('Facilitate structured benefits workshops') &&
          action.actionType === 'Engagement'
      )
    ).toBe(true);
    expect(
      processEntry.actions.some((action) =>
        action.text.includes('Capture initial ideas regarding expected benefits')
      )
    ).toBe(true);
    expect(nextStore.objectives.benefits.map((objective) => objective.id)).toEqual([
      'benefits:outcome:o1',
      'benefits:outcome:o2',
      'benefits:outcome:o3',
    ]);
  });
});
