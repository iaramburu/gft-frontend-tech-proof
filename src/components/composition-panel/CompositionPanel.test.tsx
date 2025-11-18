import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CompositionPanel } from './CompositionPanel';

describe('CompositionPanel', () => {
    it('should render the title and description', () => {
        render(<CompositionPanel />);

        const title = screen.getByText('Composición, cuidados & origen');
        const description = screen.getByText(/Lorem ipsum dolor sit amet/i);

        expect(title).toBeInTheDocument();
        expect(description).toBeInTheDocument();
    });

    it('should have correct class names', () => {
        const { container } = render(<CompositionPanel />);
        const root = container.querySelector('.composition-panel');
        const title = container.querySelector('.composition-panel.title');
        const desc = container.querySelector('.composition-panel.desc');

        expect(root).toBeTruthy();
        expect(title).toBeTruthy();
        expect(desc).toBeTruthy();
    });
});
