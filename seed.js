import { db, STORE_ID } from './src/firebase/config';
import { collection, addDoc } from 'firebase/firestore';

const seedData = async () => {
    const products = [
        { name: 'DFC Original Bucket', description: '8 pieces of our secret recipe fried chicken.', price: 19.99, category: 'Spicy Chicken', image: '', isOutOfStock: false, storeId: STORE_ID },
        { name: 'Spicy Zinger', description: 'Double fillet spicy burger with extra crunch.', price: 10.50, category: 'Burgers', image: '', isOutOfStock: false, storeId: STORE_ID },
        { name: 'Twister Wrap', description: 'Chicken strips, lettuce, and pepper mayo.', price: 7.99, category: 'Wraps', image: '', isOutOfStock: false, storeId: STORE_ID },
        { name: 'Mashed Potatoes', description: 'Creamy potatoes with signature gravy.', price: 3.99, category: 'Side Items', image: '', isOutOfStock: false, storeId: STORE_ID },
    ];

    try {
        for (const product of products) {
            await addDoc(collection(db, 'products'), product);
        }
        console.log("Database seeded successfully!");
    } catch (e) {
        console.error("Error seeding database:", e);
    }
};

// You can call this from your main entry point or a temporary button to initialize data.
// seedData();
