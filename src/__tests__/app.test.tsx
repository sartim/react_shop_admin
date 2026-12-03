import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import config from '../config';
import { alertActions } from '../_actions/alert.actions';
import { alert } from '../_reducers/alert.reducer';
import { HorizontalLoader } from '../pages/LoaderPage/HorizontalLoader';

describe('App Core & Helpers', () => {
  it('provides a valid apiUrl in config', () => {
    expect(config.apiUrl).toBeDefined();
    expect(typeof config.apiUrl).toBe('string');
  });

  it('creates and reduces alert actions', () => {
    const action = alertActions.success('Saved!');
    const state = alert({}, action);
    expect(state).toEqual({
      type: 'alert-success',
      message: 'Saved!',
    });
  });

  it('renders HorizontalLoader', () => {
    const { container } = render(<HorizontalLoader />);
    expect(container.querySelector('.progress')).toBeInTheDocument();
  });
});
