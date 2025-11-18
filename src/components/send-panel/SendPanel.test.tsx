import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SendPanel } from './SendPanel';

describe('SendPanel', () => {
    it('should render the title and description', () => {
        render(<SendPanel />);

        const title = screen.getByText('Envíos, cambios y devoluciones');
        const description = screen.getByText(/Lorem ipsum dolor sit amet/i);

        expect(title).toBeInTheDocument();
        expect(description).toBeInTheDocument();
    });

    it('should have correct class names', () => {
        const { container } = render(<SendPanel />);
        const root = container.querySelector('.send-panel');
        const title = container.querySelector('.send-panel.title');
        const desc = container.querySelector('.send-panel.desc');

        expect(root).toBeTruthy();
        expect(title).toBeTruthy();
        expect(desc).toBeTruthy();
    });
});
