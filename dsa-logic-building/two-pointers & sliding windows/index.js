// valid palindrome 

var isPalindrome = function (s) {
    s = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()
    let left = 0
    let right = s.length - 1
    while (left < right) {
        if (s[left] !== s[right]) {
            return false
        }
        left++
        right--
    }
    return true
};

// best time to buy and sell stock

var maxProfit = function (prices) {
    let left = 0
    let right = 1
    let maxP = 0

    while (right < prices.length) {
        if (prices[left] < prices[right]) {
            let profit = prices[right] - prices[left]

            if (profit > maxP) {
                maxP = profit
            }
        } else {
            left = right
        }
        right++
    }
    return maxP
};


//maximum subarray kanadanes algorithm

var maxSubArray = function (nums) {
    let currentSum = nums[0]
    let maxSum = nums[0]

    for (let i = 1; i < nums.length; i++) {

        if (currentSum < 0) {
            currentSum = nums[i]
        } else {
            currentSum += nums[i]
        }

        if (currentSum > maxSum) {
            maxSum = currentSum
        }
    }
    return maxSum
};
