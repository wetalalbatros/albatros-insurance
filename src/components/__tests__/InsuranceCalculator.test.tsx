import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';

// The component under test
import { InsuranceCalculator } from '../InsuranceCalculator';

// Mock the custom UI components used by InsuranceCalculator to simplify testing.
// We provide minimal implementations that forward props so the component can render.
jest.mock('../ui/card', () => ({
  Card: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  CardHeader: ({ children }: any) => <div>{children}</div>,
  CardTitle: ({ children }: any) => <h3>{children}</h3>,
  CardDescription: ({ children }: any) => <div>{children}</div>,
  CardContent: ({ children }: any) => <div>{children}</div>,
}));

jest.mock('../ui/button', () => ({
  Button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
}));

jest.mock('../ui/input', () => ({
  Input: (props: any) => <input {...props} />,
}));

jest.mock('../ui/label', () => ({
  Label: ({ children, ...props }: any) => <label {...props}>{children}</label>,
}));

// Minimal Select mock that renders a native select for test simplicity.
jest.mock('../ui/select', () => ({
  Select: ({ children, value, onValueChange }: any) => (
    <div data-testid="select-wrapper">{children}</div>
  ),
  SelectTrigger: ({ children }: any) => <div>{children}</div>,
  SelectValue: ({ placeholder }: any) => <div>{placeholder}</div>,
  SelectContent: ({ children }: any) => <div>{children}</div>,
  SelectItem: ({ children, value, onClick }: any) => (
    <div role="option" data-value={value} onClick={() => onClick?.({ target: { value } })}>
      {children}
    </div>
  ),
}));

jest.mock('../ui/separator', () => ({
  Separator: () => <hr />,
}));

describe('InsuranceCalculator', () => {
  test('renders calculator and initial prompt', () => {
    render(<InsuranceCalculator />);

    // Title and prompt present
    expect(screen.getByText(/Калькулятор страхування/i)).toBeInTheDocument();
    expect(screen.getByText(/Заповніть форму, щоб побачити розрахунок/i)).toBeInTheDocument();
  });

  test('performs a calculation for auto insurance and shows results', async () => {
    render(<InsuranceCalculator />);

    // Select insurance type by clicking the corresponding SelectItem
    const autoOption = screen.getAllByRole('option').find((el) => el.textContent?.includes('Авто'));
    expect(autoOption).toBeTruthy();
    fireEvent.click(autoOption!);

    // Fill in age
    const ageInput = screen.getByPlaceholderText('25');
    fireEvent.change(ageInput, { target: { value: '30' } });

    // Fill coverage
    const coverageInput = screen.getByPlaceholderText('500000');
    fireEvent.change(coverageInput, { target: { value: '500000' } });

    // Select term by clicking a SelectItem with '1 рік' text
    const termOption = screen.getAllByRole('option').find((el) => el.textContent?.includes('1 рік'));
    expect(termOption).toBeTruthy();
    fireEvent.click(termOption!);

    // Click calculate button
    const calcButton = screen.getByRole('button', { name: /Розрахувати вартість/i });
    fireEvent.click(calcButton);

    // Await for results to appear
    await waitFor(() => expect(screen.getByText(/на місяць/i)).toBeInTheDocument());

    // Check that some of the result details are visible
    expect(screen.getByText(/Сума покриття:/i)).toBeInTheDocument();
    expect(screen.getByText(/Франшиза:/i)).toBeInTheDocument();
  });
});
