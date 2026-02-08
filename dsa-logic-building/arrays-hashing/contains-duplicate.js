

function containsDuplicate(nums) {
    // This function checks if there are any duplicate numbers in the input array 'nums'


    let seen = new Set();
    // Step 1: Create a new Set called 'seen' to store unique numbers

    for (let i = 0; i < nums.length; i++) {
        // Step 2: Iterate through the array


        if (seen.has(nums[i])) {
            // Step 3: Check if the current number is already in 'seen'
            // If it is, return true
            return true;
        }
        seen.add(nums[i]);
        // Step 4: Add the current number to 'seen'
    }


    return false;
    // Step 5: If we finish iterating through the array without finding duplicates, return false
}

// Test Cases
console.log(containsDuplicate([1, 2, 3, 1])); // Should be true
console.log(containsDuplicate([1, 2, 3, 4])); // Should be false