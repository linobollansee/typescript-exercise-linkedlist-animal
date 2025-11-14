# 🔗 TypeScript Exercise: LinkedList (Animal)

In this exercise, you will implement a simple LinkedList to manage animals using TypeScript.

## 📌 Task: LinkedList I
### AnimalListItem
Create a class `AnimalListItem` with:
- a property `value` of type `Animal`
- a property `next` of type `AnimalListItem | null`
- a constructor accepting a parameter of type `Animal` to initialize the `value`

## 📌 Task: LinkedList II
### AnimalList
Create a class `AnimalList` with:
- a property `head` of type `AnimalListItem | null` that stores the beginning of the list
- a method `toString()` that returns a string representation of the list. For example, if the list contains animals `a`, `b`, and `c`, it should return: `"a -> b -> c"`
- a method `add(animal: Animal)` that appends an animal to the end of the list

## 🎯 BONUS Task: Remove Method
Implement a method `remove(animal: Animal)` in the `AnimalList` class that removes all occurrences of the specified animal from the list.