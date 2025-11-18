import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { AvailabilityPanel } from './AvailabilityPanel';

describe('AvailabilityPanel', () => {
    it('should render the title and description', () => {
        render(<AvailabilityPanel />);

        const title = screen.getByText('Ver disponibilidad en tienda');
        const description = screen.getByText(/Lorem ipsum dolor sit amet/i);

        expect(title).toBeInTheDocument();
        expect(description).toBeInTheDocument();
    });

    it('should have correct class names', () => {
        const { container } = render(<AvailabilityPanel />);
        const root = container.querySelector('.availability-panel');
        const title = container.querySelector('.availability-panel.title');
        const desc = container.querySelector('.availability-panel.desc');

        expect(root).toBeTruthy();
        expect(title).toBeTruthy();
        expect(desc).toBeTruthy();
    });
});
