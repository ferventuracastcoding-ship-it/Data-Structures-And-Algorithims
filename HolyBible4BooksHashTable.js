
// ✝️ THE HOLY BIBLE HASH TABLE PROJECT ✝️

// Create a Hash Table class
class HolyBibleHashTable {
    constructor(bookName) {
        this.bookName = bookName;
        this.table = {};
    }

    // Hash function
    hash(key) {
        let hashValue = 0;

        for (let i = 0; i < key.length; i++) {
            hashValue += key.charCodeAt(i);
        }

        return hashValue % 50;
    }

    // Insert a Bible verse
    insert(reference, verse) {
        const index = this.hash(reference);

        if (!this.table[index]) {
            this.table[index] = [];
        }

        this.table[index].push({
            reference: reference,
            verse: verse
        });
    }

    // Search for a Bible verse
    search(reference) {
        const index = this.hash(reference);
        const bucket = this.table[index];

        if (bucket) {
            const result = bucket.find(
                item => item.reference === reference
            );

            if (result) {
                return result;
            }
        }

        return "Verse not found!";
    }

    // Display all verses
    display() {
        console.log("\n✝️ " + this.bookName.toUpperCase());
        console.log("════════════════════════════");

        for (const index in this.table) {
            this.table[index].forEach(item => {
                console.log(`📖 ${item.reference}`);
                console.log(`"${item.verse}"`);
                console.log("✨ ----------------------");
            });
        }
    }
}

// ===================================
// 1. GENERAL HOLY BIBLE HASH TABLE
// ===================================

const bible = new HolyBibleHashTable("Holy Bible Verses");

bible.insert("John 3:16",
    "For God so loved the world, that he gave his only begotten Son.");

bible.insert("Philippians 4:13",
    "I can do all things through Christ which strengtheneth me.");

bible.insert("Psalm 23:1",
    "The Lord is my shepherd; I shall not want.");


// ===================================
// 2. BOOK OF PSALMS HASH TABLE
// ===================================

const psalms = new HolyBibleHashTable("Book of Psalms");

psalms.insert("Psalm 23:1",
    "The Lord is my shepherd; I shall not want.");

psalms.insert("Psalm 46:1",
    "God is our refuge and strength, a very present help in trouble.");

psalms.insert("Psalm 119:105",
    "Thy word is a lamp unto my feet, and a light unto my path.");


// ===================================
// 3. BOOK OF PROVERBS HASH TABLE
// ===================================

const proverbs = new HolyBibleHashTable("Book of Proverbs");

proverbs.insert("Proverbs 3:5",
    "Trust in the Lord with all thine heart.");

proverbs.insert("Proverbs 3:6",
    "In all thy ways acknowledge him, and he shall direct thy paths.");

proverbs.insert("Proverbs 18:10",
    "The name of the Lord is a strong tower: the righteous runneth into it, and is safe.");


// ===================================
// 4. BOOK OF ROMANS HASH TABLE
// ===================================

const romans = new HolyBibleHashTable("Book of Romans");

romans.insert("Romans 8:28",
    "And we know that all things work together for good to them that love God.");

romans.insert("Romans 12:2",
    "Be ye transformed by the renewing of your mind.");

romans.insert("Romans 10:9",
    "If thou shalt confess with thy mouth the Lord Jesus, and shalt believe in thine heart that God hath raised him from the dead, thou shalt be saved.");


// ===================================
// 5. BOOK OF KINGS HASH TABLE
// ===================================

const kings = new HolyBibleHashTable("Books of Kings");

kings.insert("1 Kings 8:61",
    "Let your heart therefore be perfect with the Lord our God.");

kings.insert("1 Kings 18:21",
    "If the Lord be God, follow him.");

kings.insert("2 Kings 6:16",
    "Fear not: for they that be with us are more than they that be with them.");


// ===================================
// DISPLAY ALL FIVE HASH TABLES
// ===================================

console.log("🌟 WELCOME TO THE HOLY BIBLE HASH TABLES 🌟");

bible.display();
psalms.display();
proverbs.display();
romans.display();
kings.display();


// ===================================
// SEARCH FOR A SPECIFIC VERSE
// ===================================

console.log("\n🔍 SEARCHING THE WORD OF GOD:");

console.log(psalms.search("Psalm 23:1"));
console.log(proverbs.search("Proverbs 3:5"));
console.log(romans.search("Romans 8:28"));
console.log(kings.search("2 Kings 6:16"));

console.log("\n✝️ END OF BIBLE HASH TABLE PROJECT ✝️");
