var removeDuplicates = function (nums) {
  let i = 0;

  for (let j = 1; j < nums.length; j++) {
    if (nums[j] !== nums[i]) {
      i++;
      nums[i] = nums[j];
    }
  }

  return i + 1;
};

// Example usage:
const nums = [1, 1, 2];
const newLength = removeDuplicates(nums);
console.log(newLength);
console.log(nums.slice(0, newLength)); // Output: [1, 2]