
// ✝️ HOLY BIBLE HASH TABLE ✝️
// BOOK OF PROVERBS - 5 VERSES

class BibleHashTable {
    constructor(size = 10) {
        this.size = size;
        this.table = new Array(size);
    }

    // HASH FUNCTION
    hash(key) {
        let hashValue = 0;

        for (let i = 0; i < key.length; i++) {
            hashValue += key.charCodeAt(i);
        }

        return hashValue % this.size;
    }

    // INSERT VERSE
    insert(reference, verse) {
        const index = this.hash(reference);

        if (!this.table[index]) {
            this.table[index] = [];
        }

        this.table[index].push({
            reference,
            verse
        });
    }

    // SEARCH VERSE
    search(reference) {
        const index = this.hash(reference);
        const bucket = this.table[index];

        if (bucket) {
            const result = bucket.find(
                item => item.reference === reference
            );

            return result || "Verse not found!";
        }

        return "Verse not found!";
    }

    // DISPLAY ALL VERSES
    display() {
        console.log("✨ BOOK OF PROVERBS ✨");
        console.log("5 HOLY BIBLE VERSES");
        console.log("==========================");

        let count = 1;

        for (const bucket of this.table) {
            if (bucket) {
                for (const item of bucket) {
                    console.log(`\n📖 VERSE ${count}`);
                    console.log(item.reference);
                    console.log(item.verse);
                    console.log("--------------------------");
                    count++;
                }
            }
        }

        console.log("✝️ END OF HASH TABLE ✝️");
    }
}

// CREATE HASH TABLE
const proverbs = new BibleHashTable(10);

// INSERT 5 PROVERBS

proverbs.insert("Proverbs 3:5",
    "Trust in the LORD with all thine heart; and lean not unto thine own understanding.");

proverbs.insert("Proverbs 3:6",
    "In all thy ways acknowledge him, and he shall direct thy paths.");

proverbs.insert("Proverbs 4:7",
    "Wisdom is the principal thing; therefore get wisdom.");

proverbs.insert("Proverbs 16:3",
    "Commit thy works unto the LORD, and thy thoughts shall be established.");

proverbs.insert("Proverbs 18:10",
    "The name of the LORD is a strong tower: the righteous runneth into it, and is safe.");

// DISPLAY ALL 5 VERSES
proverbs.display();

// SEARCH FOR A VERSE
console.log("\n🔍 SEARCHING FOR A VERSE:");
console.log(proverbs.search("Proverbs 3:5"));
console.log(proverbs.search("Proverbs 18:10"));
