
// ==========================================
// 1. SINGLY LINKED LIST
// ==========================================

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class SinglyLinkedList {
    constructor() {
        this.head = null;
    }

    append(data) {
        const newNode = new Node(data);

        if (!this.head) {
            this.head = newNode;
            return;
        }

        let current = this.head;

        while (current.next) {
            current = current.next;
        }

        current.next = newNode;
    }

    prepend(data) {
        const newNode = new Node(data);
        newNode.next = this.head;
        this.head = newNode;
    }

    delete(data) {
        let current = this.head;
        let previous = null;

        while (current) {
            if (current.data === data) {
                if (!previous) {
                    this.head = current.next;
                } else {
                    previous.next = current.next;
                }

                return true;
            }

            previous = current;
            current = current.next;
        }

        return false;
    }

    search(data) {
        let current = this.head;

        while (current) {
            if (current.data === data) {
                return true;
            }

            current = current.next;
        }

        return false;
    }

    length() {
        let count = 0;
        let current = this.head;

        while (current) {
            count++;
            current = current.next;
        }

        return count;
    }

    display() {
        let current = this.head;
        const values = [];

        while (current) {
            values.push(current.data);
            current = current.next;
        }

        console.log(values.join(" -> ") + " -> null");
    }
}


// ==========================================
// 2. DOUBLY LINKED LIST
// ==========================================

class DoubleNode {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    append(data) {
        const newNode = new DoubleNode(data);

        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }

        newNode.prev = this.tail;
        this.tail.next = newNode;
        this.tail = newNode;
    }

    prepend(data) {
        const newNode = new DoubleNode(data);

        if (!this.head) {
            this.head = this.tail = newNode;
            return;
        }

        newNode.next = this.head;
        this.head.prev = newNode;
        this.head = newNode;
    }

    delete(data) {
        let current = this.head;

        while (current) {
            if (current.data === data) {
                if (current.prev) {
                    current.prev.next = current.next;
                } else {
                    this.head = current.next;
                }

                if (current.next) {
                    current.next.prev = current.prev;
                } else {
                    this.tail = current.prev;
                }

                return true;
            }

            current = current.next;
        }

        return false;
    }

    search(data) {
        let current = this.head;

        while (current) {
            if (current.data === data) {
                return true;
            }

            current = current.next;
        }

        return false;
    }

    length() {
        let count = 0;
        let current = this.head;

        while (current) {
            count++;
            current = current.next;
        }

        return count;
    }

    displayForward() {
        let current = this.head;
        const values = [];

        while (current) {
            values.push(current.data);
            current = current.next;
        }

        console.log(values.join(" <-> ") + " <-> null");
    }

    displayBackward() {
        let current = this.tail;
        const values = [];

        while (current) {
            values.push(current.data);
            current = current.prev;
        }

        console.log(values.join(" <-> ") + " <-> null");
    }
}


// ==========================================
// 3. CIRCULAR LINKED LIST
// ==========================================

class CircularNode {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class CircularLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    append(data) {
        const newNode = new CircularNode(data);

        if (!this.head) {
            this.head = this.tail = newNode;
            newNode.next = this.head;
            return;
        }

        this.tail.next = newNode;
        this.tail = newNode;
        this.tail.next = this.head;
    }

    prepend(data) {
        const newNode = new CircularNode(data);

        if (!this.head) {
            this.head = this.tail = newNode;
            newNode.next = this.head;
            return;
        }

        newNode.next = this.head;
        this.head = newNode;
        this.tail.next = this.head;
    }

    delete(data) {
        if (!this.head) return false;

        let current = this.head;
        let previous = this.tail;

        do {
            if (current.data === data) {
                if (this.head === this.tail) {
                    this.head = this.tail = null;
                } else {
                    previous.next = current.next;

                    if (current === this.head) {
                        this.head = current.next;
                    }

                    if (current === this.tail) {
                        this.tail = previous;
                    }

                    this.tail.next = this.head;
                }

                return true;
            }

            previous = current;
            current = current.next;

        } while (current !== this.head);

        return false;
    }

    search(data) {
        if (!this.head) return false;

        let current = this.head;

        do {
            if (current.data === data) {
                return true;
            }

            current = current.next;

        } while (current !== this.head);

        return false;
    }

    length() {
        if (!this.head) return 0;

        let count = 0;
        let current = this.head;

        do {
            count++;
            current = current.next;

        } while (current !== this.head);

        return count;
    }

    display() {
        if (!this.head) {
            console.log("Empty Circular Linked List");
            return;
        }

        let current = this.head;
        const values = [];

        do {
            values.push(current.data);
            current = current.next;

        } while (current !== this.head);

        console.log(values.join(" -> ") + " -> (back to head)");
    }
}


// ==========================================
// 4. TEST ALL THREE LINKED LISTS
// ==========================================

console.log("\n===== SINGLY LINKED LIST =====");

const singly = new SinglyLinkedList();

singly.append(10);
singly.append(20);
singly.append(30);
singly.prepend(5);

singly.display();

console.log("Search 20:", singly.search(20));
console.log("Length:", singly.length());

singly.delete(20);
singly.display();


console.log("\n===== DOUBLY LINKED LIST =====");

const doubly = new DoublyLinkedList();

doubly.append(10);
doubly.append(20);
doubly.append(30);
doubly.prepend(5);

doubly.displayForward();
doubly.displayBackward();

console.log("Search 20:", doubly.search(20));
console.log("Length:", doubly.length());

doubly.delete(20);
doubly.displayForward();


console.log("\n===== CIRCULAR LINKED LIST =====");

const circular = new CircularLinkedList();

circular.append(10);
circular.append(20);
circular.append(30);
circular.prepend(5);

circular.display();

console.log("Search 20:", circular.search(20));
console.log("Length:", circular.length());

circular.delete(20);
circular.display();
