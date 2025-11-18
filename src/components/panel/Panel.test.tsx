import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Panel } from './Panel';

describe('Panel', () => {
    it('should not render when content is null', () => {
        const { container } = render(<Panel content={null} onClose={vi.fn()} />);
        expect(container.querySelector('.show')).toBeNull();
    });

    it('should render when content is provided', () => {
        render(<Panel content={<div>Contenido</div>} onClose={vi.fn()} />);
        expect(screen.getByText('Contenido')).toBeInTheDocument();
        expect(document.querySelector('.panel.show')).toBeTruthy();
    });

    it('should call onClose when overlay is clicked', () => {
        const onClose = vi.fn();
        const { container } = render(<Panel content={<div>Contenido</div>} onClose={onClose} />);
        const overlay = container.querySelector('.panel-overlay');
        expect(overlay).toBeTruthy();
        fireEvent.click(overlay!);
        expect(onClose).toHaveBeenCalled();
    });

    it('should call onClose when close button is clicked', () => {
        const onClose = vi.fn();
        render(<Panel content={<div>Contenido</div>} onClose={onClose} />);
        fireEvent.click(screen.getByRole('button'));
        expect(onClose).toHaveBeenCalled();
    });
});
