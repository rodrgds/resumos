import { expect, test } from '@playwright/test';

for (const bank of ['mt1', 'mt2']) {
  test(`FSI ${bank} solutions do not repeat explanation paragraphs`, async ({
    page,
  }) => {
    await page.goto(`/cadeiras/fsi/exercicios-${bank}/`);
    await expect(page.locator('[data-exercise]')).toHaveCount(
      bank === 'mt1' ? 189 : 190,
    );
    const duplicates = await page
      .locator('[data-exercise]')
      .evaluateAll((exercises) =>
        exercises.flatMap((exercise) => {
          const paragraphs = Array.from(
            exercise.querySelectorAll('[data-solution] p'),
            (paragraph) => paragraph.textContent?.replace(/\s+/g, ' ').trim(),
          ).filter(Boolean);
          return paragraphs.length !== new Set(paragraphs).size
            ? [exercise.id]
            : [];
        }),
      );
    expect(duplicates).toEqual([]);
  });
}

test('an old-exam bank renders its questions and worked solution', async ({
  page,
}) => {
  await page.goto('/cadeiras/alga/exercicios-mt1/');
  await expect(
    page.getByRole('heading', { name: 'Exercícios MT1', exact: true }),
  ).toBeVisible();
  await expect(page.locator('[data-exercise]')).toHaveCount(13);
  const first = page.locator('[data-exercise]').first();
  await first.locator('.exercise-disclosure > summary').click();
  const modal = first.locator('dialog.exercise-modal');
  await expect(modal).toBeVisible();
  await expect(modal.getByRole('heading', { level: 2 })).toHaveText(
    'Quadrado de uma matriz igual a menos a identidade',
  );
  await expect(modal.locator('.exercise-prompt')).toContainText(
    'Indique os valores de',
  );
  await modal.locator('[data-response]').fill('a = -6, b = -1');
  await modal.getByRole('button', { name: 'Comparar com a solução' }).click();
  await expect(
    modal.locator('[data-help="solution"]').first(),
  ).toHaveJSProperty('open', true);
  await expect(modal.locator('.exercise-checklist')).toContainText(
    'A resposta indica',
  );
});
