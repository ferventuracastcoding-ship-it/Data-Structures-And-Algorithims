// ======================================================
// HASH TABLE
// SEPARATE CHAINING + COLLISION HANDLING
// ======================================================

class HashTable {

    constructor(size = 7) {

        // Number of buckets
        this.size = size;

        // Create empty buckets
        this.table = new Array(size);

        // Initialize every bucket
        for (let i = 0; i < size; i++) {
            this.table[i] = [];
        }
    }


    // ==================================================
    // HASH FUNCTION
    // ==================================================

    hash(key) {

        let hash = 0;

        for (let i = 0; i < key.length; i++) {

            hash += key.charCodeAt(i);

        }

        return hash % this.size;
    }


    // ==================================================
    // INSERT
    // ==================================================

    set(key, value) {

        const index = this.hash(key);

        const bucket = this.table[index];

        // Check whether the key already exists
        for (let pair of bucket) {

            if (pair.key === key) {

                pair.value = value;

                console.log(
                    `Updated "${key}" at index ${index}`
                );

                return;
            }
        }

        // Add new key/value pair
        bucket.push({
            key: key,
            value: value
        });

        // Collision detection
        if (bucket.length > 1) {

            console.log(
                `⚠️ COLLISION: "${key}" → index ${index}`
            );

        } else {

            console.log(
                `Inserted "${key}" → index ${index}`
            );
        }
    }


    // ==================================================
    // SEARCH
    // ==================================================

    get(key) {

        const index = this.hash(key);

        const bucket = this.table[index];

        // Search through the chain
        for (let pair of bucket) {

            if (pair.key === key) {

                return pair.value;
            }
        }

        return undefined;
    }


    // ==================================================
    // CHECK IF KEY EXISTS
    // ==================================================

    has(key) {

        const index = this.hash(key);

        const bucket = this.table[index];

        for (let pair of bucket) {

            if (pair.key === key) {

                return true;
            }
        }

        return false;
    }


    // ==================================================
    // DELETE
    // ==================================================

    delete(key) {

        const index = this.hash(key);

        const bucket = this.table[index];

        for (let i = 0; i < bucket.length; i++) {

            if (bucket[i].key === key) {

                bucket.splice(i, 1);

                console.log(
                    `Deleted "${key}" from index ${index}`
                );

                return true;
            }
        }

        return false;
    }


    // ==================================================
    // DISPLAY HASH TABLE
    // ==================================================

    display() {

        console.log("\n================================");
        console.log("HASH TABLE");
        console.log("================================");

        for (let i = 0; i < this.size; i++) {

            const bucket = this.table[i];

            if (bucket.length === 0) {

                console.log(`${i}: EMPTY`);

            } else {

                let chain = bucket
                    .map(pair => `${pair.key} → ${pair.value}`)
                    .join(" → ");

                console.log(
                    `${i}: ${chain}`
                );
            }
        }

        console.log("================================\n");
    }
}


// ======================================================
// CREATE HASH TABLE
// ======================================================

const hashTable = new HashTable(7);


// ======================================================
// INSERT VALUES
// ======================================================

hashTable.set("cat", "Animal");

hashTable.set("dog", "Animal");

hashTable.set("car", "Vehicle");

hashTable.set("bus", "Vehicle");

hashTable.set("apple", "Fruit");

hashTable.set("banana", "Fruit");

hashTable.set("orange", "Fruit");


// ======================================================
// DISPLAY
// ======================================================

hashTable.display();


// ======================================================
// SEARCH
// ======================================================

console.log(
    "Search cat:",
    hashTable.get("cat")
);

console.log(
    "Search banana:",
    hashTable.get("banana")
);


// ======================================================
// CHECK
// ======================================================

console.log(
    "Has dog?",
    hashTable.has("dog")
);

console.log(
    "Has airplane?",
    hashTable.has("airplane")
);


// ======================================================
// UPDATE
// ======================================================

hashTable.set("cat", "Mammal");

console.log(
    "Updated cat:",
    hashTable.get("cat")
);


// ======================================================
// DELETE
// ======================================================

hashTable.delete("dog");


// ======================================================
// DISPLAY AGAIN
// ======================================================

hashTable.display();
