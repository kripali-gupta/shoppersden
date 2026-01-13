import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import Gifts from './Gifts';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';


//Mock Data
const mockGifts = Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    name: `Gift ${i + 1}`,
    description: `Description for Gift ${i + 1}`,
    price: (i + 1) * 10,
    image: `img${i + 1}.jpg`
}));

describe('Gifts Component', () => {
    beforeEach(() => {
        global.fetch = vi.fn().mockResolvedValue({
            json: vi.fn().mockResolvedValue({ data: mockGifts }),
        });
    });
    afterEach(() => {
        vi.resetAllMocks();
    });
    it('calls api to fetch gifts on mount', async () => {
        render(<Gifts apiUrl={`${import.meta.env.VITE_API_URL}/api/gifts`} />);
        await waitFor(() =>
            expect(fetch).toHaveBeenCalledTimes(1)
        );
        expect(fetch).toHaveBeenCalledWith(`${import.meta.env.VITE_API_URL}/api/gifts`)
        expect(mockGifts.length).toBe(6);
        const headings = await screen.findAllByRole("heading", { level: 6 });
        expect(headings).toHaveLength(6)//items per page
        expect(screen.queryByText("Gift 1")).toBeInTheDocument();
        expect(screen.queryByText("Gift 5")).toBeInTheDocument();
        expect(screen.queryByText("Gift 7")).not.toBeInTheDocument();

    });

});