import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MeasuresPanel } from './MeasuresPanel';

describe('MeasuresPanel', () => {
    it('should render the title and description', () => {
        render(<MeasuresPanel />);

        const title = screen.getByText('Medidas del producto');
        const description = screen.getByText(/Lorem ipsum dolor sit amet/i);

        expect(title).toBeInTheDocument();
        expect(description).toBeInTheDocument();
    });

    it('should have correct class names', () => {
        const { container } = render(<MeasuresPanel />);
        const root = container.querySelector('.measures-panel');
        const title = container.querySelector('.measures-panel.title');
        const desc = container.querySelector('.measures-panel.desc');

        expect(root).toBeTruthy();
        expect(title).toBeTruthy();
        expect(desc).toBeTruthy();
    });
});
