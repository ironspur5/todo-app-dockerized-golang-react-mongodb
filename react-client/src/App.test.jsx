import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import { afterEach, expect, test } from 'vitest';
import './setupTests';
import App from './App';

const originalAdapter = axios.defaults.adapter;

afterEach(() => {
  cleanup();
  axios.defaults.adapter = originalAdapter;
});

test('loads tasks and posts JSON without requiring a CORS preflight', async () => {
  const tasks = [{ _id: '1', task: 'First task' }];
  const newTask = 'Check + signs & spaces';
  axios.defaults.adapter = async config => {
    expect(config.url).toBe('http://localhost:8080/api/task');
    if (config.method === 'post') {
      expect(config.headers.getContentType()).toBe('application/x-www-form-urlencoded');
      expect(JSON.parse(config.data)).toEqual({ task: newTask });
      tasks.push({ _id: '2', task: newTask });
    }
    return { data: tasks.slice(), status: 200 };
  };

  render(<App />);
  expect(await screen.findByText('First task')).toBeInTheDocument();
  const input = screen.getByPlaceholderText('Create Task');
  fireEvent.change(input, { target: { value: newTask } });
  fireEvent.submit(input.closest('form'));
  expect(await screen.findByText(newTask)).toBeInTheDocument();
  expect(input).toHaveValue('');
});
