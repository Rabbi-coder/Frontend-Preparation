# 1. Contains Duplicate

**Difficulty:** Easy | **Pattern:** Hash Set

### ❓ Problem

Check if an integer array contains any duplicate value.
`[1, 2, 3, 1]` -> `true`
`[1, 2, 3, 4]` -> `false`

### 💡 Logic

1. Create an empty **Set** (to store unique values).
2. Loop through the array.
3. If the number is already in the Set -> Return `true`.
4. If not, add it to the Set.
5. If loop finishes, return `false`.

### ⏳ Complexity

- **Time:** O(n) (One pass)
- **Space:** O(n) (Storing elements in Set)
