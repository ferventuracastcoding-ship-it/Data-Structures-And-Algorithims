class Stack {
    constructor() {
        this.q1 = [];
        this.q2 = [];
    }
    // Push an element into the stack
    push(x) {
        // Step 1: Add new element to q2
        this.q2.push(x);
        // Step 2: Move all elements from q1 to q2
        while (this.q1.length > 0) {
            this.q2.push(this.q1.shift());
        }
        // Step 3: Swap q1 and q2
        let temp = this.q1;
        this.q1 = this.q2;
        this.q2 = temp;
    }
    // Remove the top element
    pop() {
        if (this.q1.length === 0) {
            return "Stack is empty";
        }
        return this.q1.shift();
    }
    // Get the top element without removing it
    top() {
        return this.q1.length === 0
            ? "Stack is empty"
            : this.q1[0];
    }
    // Check if stack is empty
    isEmpty() {
        return this.q1.length === 0;
    }
}
const stack = new Stack();
stack.push(10);
stack.push(20);
stack.push(30);
console.log(stack.pop()); // 30
console.log(stack.pop()); // 20
console.log(stack.top()); // 10
