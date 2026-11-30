class CircularNode {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}
class CircularLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }
    append(value) {
        const node = new CircularNode(value);
        if (this.head === null) {
            this.head = node;
            this.tail = node;
            node.next = this.head;
            return;
        }
        node.next = this.head;
        this.tail.next = node;
        this.tail = node;
    }
    // Display exactly one complete cycle.
    display() {
        if (this.head === null) {
            console.log("List is empty.");
            return;
        }
     // let current = this.head;
     // let result = [];
        let current = this.head;
        let result = [];
         // result.push(current.value);
         // current = current.next;
        do {
            result.push(current.value);
            current = current.next;
        } while (current !== this.head);

        console.log(
         // result.join(" -> ") +
         // " -> back to " +
         // this.head.value
            result.join(" -> ") +
            " -> back to " +
            this.head.value
        );
    }

    // Move around the circle.
    rotate() {
     // this.head === null) return;
        if (this.head === null) return;
     // this.head = this.head.next;
     // this.tail = this.tail.next;
        this.head = this.head.next;
        this.tail = this.tail.next;
    }
}
// Circular object, Circular Linked List
const circular = new CircularLinkedList();

circular.append("Earth");
circular.append("Mars");
circular.append("Jupiter");
circular.append("Saturn");
// circular.display
circular.display();

console.log("\nRotate:");
// Circular.rotate
circular.rotate();
// circular.display
circular.display();
