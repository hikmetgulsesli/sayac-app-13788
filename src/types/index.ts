export interface CounterState {
  count: number;
}

export type CounterAction = 'increment' | 'decrement' | 'reset';