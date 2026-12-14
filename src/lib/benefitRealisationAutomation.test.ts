import { describe, expect, it } from 'vitest';

import { syncBenefitRealisationDerivedContent } from './benefitRealisationAutomation';
import { initializeStore } from './adoptionState';

describe('syncBenefitRealisationDerivedContent', () => {
  it('SHOULD seed updated readiness-level actions and the realised outcome WHERE Benefit Realisation is synced', () => {
    // arrange
    const store = initializeStore({
      currentDraft: {
        benefit_realisation: {
          'Planning and Risk': { score: 0, rationale: '', evidence: '', actions: [] },
          'Process and Sustainment': { score: 0, rationale: '', evidence: '', actions: [] },
        },
      },
      objectives: {},
    });

    // act
    const nextStore = syncBenefitRealisationDerivedContent(store);
    const planning = nextStore.currentDraft.benefit_realisation['Planning and Risk'];

    // assert
    expect(
      planning.actions.some((action) => action.text.includes('Track benefit performance'))
    ).toBe(true);
    expect(
      [...new Set(planning.actions.map((action) => action.readinessScore))].sort()
    ).toEqual([0, 1, 2, 3, 4, 5]);
    expect(
      planning.actions.some((action) => action.id.startsWith('benefit-realisation-action:'))
    ).toBe(true);
    expect(nextStore.objectives.benefit_realisation.map((objective) => objective.id)).toContain(
      'benefit-realisation:outcome:o3'
    );
    const dayToDayImprovements = nextStore.currentDraft.benefit_realisation[
      'Process and Sustainment'
    ].actions.find((action) =>
      action.text.includes('Ask affected teams what improvements they expect')
    );
    expect(
      nextStore.objectives.benefit_realisation
        .find((objective) => objective.id === 'benefit-realisation:outcome:o3')
        ?.linkedActions
    ).toContainEqual({
      lens: 'Process and Sustainment',
      actionId: dayToDayImprovements?.id,
    });
    expect(nextStore.currentDraft.benefits).toBeUndefined();
  });

  it('SHOULD seed Level 5 sustain actions In Progress with no dates WHERE Benefit Realisation is synced', () => {
    // arrange
    const store = initializeStore({
      currentDraft: {
        benefit_realisation: {
          'Planning and Risk': { score: 0, rationale: '', evidence: '', actions: [] },
          'Process and Sustainment': { score: 0, rationale: '', evidence: '', actions: [] },
        },
      },
      objectives: {},
    });

    // act
    const nextStore = syncBenefitRealisationDerivedContent(store);
    const levelFive = nextStore.currentDraft.benefit_realisation['Planning and Risk'].actions.filter(
      (action) => action.readinessScore === 5
    );

    // assert
    expect(levelFive.length).toBeGreaterThan(0);
    expect(levelFive.every((action) => action.status === 'In Progress')).toBe(true);
    expect(levelFive.every((action) => !action.startDate && !action.dueDate)).toBe(true);
    expect(levelFive.every((action) => /:5-5:\d+$/.test(action.id))).toBe(true);
  });
});
