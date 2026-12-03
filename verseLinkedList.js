// ✝️ HOLY VERSE LINKED LIST ✝️
class Node {
    constructor(verse, reference) {
        this.verse = verse;
        this.reference = reference;
        this.next = null;
    }
}

class HolyVerseLinkedList {
    constructor() {
        this.head = null;
    }

    // Add a new Bible verse
    addVerse(verse, reference) {
        const newNode = new Node(verse, reference);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }
    }

    // Display all four holy verses
    displayVerses() {
        let current = this.head;
        let count = 1;

        console.log("✨ WELCOME TO THE WORD OF GOD ✨");
        console.log("══════════════════════════════");

        while (current !== null) {
            console.log(`📖 HOLY VERSE ${count}`);
            console.log(`${current.reference}`);
            console.log(`"${current.verse}"`);
            console.log("        ⬇️");

            current = current.next;
            count++;
        }

        console.log("✝️ END OF THE JOURNEY OF FAITH ✝️");
    }
}

// Create the linked list
const holyVerses = new HolyVerseLinkedList();

// Insert 4 Bible verses
holyVerses.addVerse(
    "For God so loved the world, that he gave his only begotten Son.",
    "John 3:16"
);

holyVerses.addVerse(
    "I can do all things through Christ which strengtheneth me.",
    "Philippians 4:13"
);

holyVerses.addVerse(
    "The Lord is my shepherd; I shall not want.",
    "Psalm 23:1"
);

holyVerses.addVerse(
    "Trust in the Lord with all thine heart.",
    "Proverbs 3:5"
);

// Print the linked list
holyVerses.displayVerses();
