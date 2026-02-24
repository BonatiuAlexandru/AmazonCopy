import {formatCurrency} from '../../scripts/utils/money.js';

describe('test suite: formatCurrency', () => {

  it('converts cents in to dollars', () => {
    //"expect" is a function that helps as compare
    expect(formatCurrency(2095)).toEqual('20.95');
  });

   it('works with 0', () => {
    //"expect" is a function that helps as compare
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('rounds up to the nearest cent', () => {
    //"expect" is a function that helps as compare
    expect(formatCurrency(2000.5)).toEqual('20.01');
  });
});