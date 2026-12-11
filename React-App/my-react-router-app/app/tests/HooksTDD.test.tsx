import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useToggle } from '../hooks/Hooks';

describe('useToggle', () => {
    it('starts as false when no initial value is given', () => {
        const { result } = renderHook(() => useToggle());

        expect(result.current[0]).toBe(false);
    });

    it('starts with the initial value it is given', () => {
        const { result } = renderHook(() => useToggle(true));

        expect(result.current[0]).toBe(true);
    });

    it('flips false to true when toggled', () => {
        const { result } = renderHook(() => useToggle(false));

        act(() => result.current[1]());

        expect(result.current[0]).toBe(true);
    });
});
