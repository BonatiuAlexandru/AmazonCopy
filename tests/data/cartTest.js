import {addToCart,cart,loadFromStorage} from '../../data/cart.js';

describe('test suite: addToCart', () => {

  //TEST COVERAGE = how much of the code is being tested (we try to maximize the test coverage)
  //For example, our function has an "if" so we will test that too

  it('adds an existing product to the cart', () => {
      
    spyOn(localStorage, 'setItem');

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{

        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });

    loadFromStorage();


    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart.length).toEqual(1);
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart[0].quantity).toEqual(2);
    });


    it('adds a new product to the card', () => {
      //MOCKS = lets us replace a method with a fake version

      //When we see the cart, at the final of our addToCart function, we have the function "saveToStorage". When we do this test, we don t want, after we do loadFromStorage, to make that function and maybe change our data. That's why we work like this, we do a fake copy to the variable down bellow.
      spyOn(localStorage, 'setItem');

      spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([]);
      });

      loadFromStorage();


      addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart.length).toEqual(1);
      //Checks how many times "localStorage.setItem" was called. this method works ONLY if we mocked with spyOn
      expect(localStorage.setItem).toHaveBeenCalledTimes(1);
      expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      expect(cart[0].quantity).toEqual(1);
    });

});