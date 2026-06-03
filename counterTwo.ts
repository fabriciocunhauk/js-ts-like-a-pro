type Counter = {
    increment: () => number,
    decrement: () => number,
    reset: () => number,
}

function createCounter(init: number): Counter {

    // Increment number
    function increment() {
    // if number is not 0 increment and return sum
    if (init !== 0) return init + 1;

    //if its === 0, add 1 to it return, 
    if (init === 0) {
        return init = 1;
    } else {
        return init +2 ; 
    };
    // if called again take the previous rseult and add to one again

    }

    // Decrement
    function decrement() {
        if (init > 2) {
            return init -1
        } else {
        return init;
        };
    }

    //Reset
    function reset() {
        if (init === 1) return 0;
        return init
    }
    
    return { increment, decrement, reset }
};

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */

console.log(createCounter(0).increment());
console.log(createCounter(0).increment());

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */