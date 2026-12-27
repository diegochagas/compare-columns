import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import App from './App';

afterEach(cleanup);

const HEADER = 'name,city,email';
const ANA = 'Ana,Recife,ana@example.com';
const BIA = 'Bia,Olinda,bia@example.com';

/** Picks both files, compares them and returns the report. Example: await compareFiles([HEADER, ANA], [HEADER, BIA]). */
async function compareFiles(firstLines, secondLines) {
  const { container } = render(<App />);
  const pickers = container.querySelectorAll('input[type="file"]');
  for (const [index, lines] of [firstLines, secondLines].entries()) {
    const fileName = `file${index + 1}.csv`;
    fireEvent.change(pickers[index], { target: { files: [new File([lines.join('\n')], fileName)] } });
    await screen.findByText(fileName);
  }
  fireEvent.click(screen.getByRole('button', { name: 'Compare columns' }));
  return screen.getByRole('textbox').value;
}

test('renders the two CSV pickers and the compare button', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /compare value of columns/i })).toBeTruthy();
  expect(screen.getAllByText('Choose .csv file')).toHaveLength(2);
  expect(screen.getByRole('button', { name: 'Compare columns' })).toBeTruthy();
});

test('reports a difference in the first row after the column names', async () => {
  const report = await compareFiles([HEADER, ANA, BIA], [HEADER, ANA.replace('Recife', 'Natal'), BIA]);
  expect(report).toContain('"column":"city","value":"Recife"');
  expect(report).toContain('"column":"city","value":"Natal"');
});

test('reports a difference in the last row', async () => {
  const report = await compareFiles([HEADER, ANA, BIA], [HEADER, ANA, BIA.replace('Olinda', 'Natal')]);
  expect(report).toContain('"column":"city","value":"Olinda"');
  expect(report).not.toContain('Recife');
});

test('does not compare the column names as if they were a row', async () => {
  const report = await compareFiles([HEADER, ANA], ['nome,cidade,contato', ANA]);
  expect(report).toBe("The tables don't have discrepancys");
});
