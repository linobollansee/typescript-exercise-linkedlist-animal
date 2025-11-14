// Animal type definition | Tier-Typdefinition
type Animal = string;

// 📌 Task: LinkedList I - AnimalListItem
// Class for a single item in the linked list | Klasse für ein einzelnes Element in der verketteten Liste
class AnimalListItem {
  // ✓ Property `value` of type `Animal` | Eigenschaft `value` vom Typ `Animal`
  value: Animal;

  // ✓ Property `next` of type `AnimalListItem | null` | Eigenschaft `next` vom Typ `AnimalListItem | null`
  next: AnimalListItem | null = null;

  // ✓ Constructor accepting a parameter of type `Animal` to initialize the `value` | Konstruktor, der einen Parameter vom Typ `Animal` akzeptiert, um `value` zu initialisieren
  constructor(value: Animal) {
    // Set the value property to the passed animal | Setze die value-Eigenschaft auf das übergebene Tier
    this.value = value;
  }
}

// 📌 Task: LinkedList II - AnimalList
// Class for managing the linked list | Klasse zur Verwaltung der verketteten Liste
class AnimalList {
  // ✓ Property `head` of type `AnimalListItem | null` that stores the beginning of the list | Eigenschaft `head` vom Typ `AnimalListItem | null`, die den Anfang der Liste speichert
  head: AnimalListItem | null = null;

  // ✓ Method `add(animal: Animal)` that appends an animal to the end of the list | Methode `add(animal: Animal)`, die ein Tier am Ende der Liste hinzufügt
  add(animal: Animal) {
    // Create a new list item with the animal | Erstelle ein neues Listenelement mit dem Tier
    const item = new AnimalListItem(animal);
    // If the list is empty, set the new item as head | Wenn die Liste leer ist, setze das neue Element als head
    if (!this.head) this.head = item;
    else {
      // Start at the head of the list | Beginne am Anfang der Liste
      let curr = this.head;
      // Traverse to the end of the list | Durchlaufe die Liste bis zum Ende
      while (curr.next) curr = curr.next;
      // Attach the new item to the end | Hänge das neue Element ans Ende an
      curr.next = item;
    }
  }

  // ✓ Method `toString()` that returns a string representation of the list | Methode `toString()`, die eine String-Darstellung der Liste zurückgibt
  // Example: if the list contains animals `a`, `b`, and `c`, it returns: "a -> b -> c" | Beispiel: wenn die Liste die Tiere `a`, `b` und `c` enthält, gibt sie zurück: "a -> b -> c"
  toString() {
    // Create an array to collect all animal values | Erstelle ein Array, um alle Tierwerte zu sammeln
    const vals: Animal[] = [];
    // Start at the head of the list | Beginne am Anfang der Liste
    let curr = this.head;
    // Traverse the entire list | Durchlaufe die gesamte Liste
    while (curr) {
      // Add the current animal to the array | Füge das aktuelle Tier zum Array hinzu
      vals.push(curr.value);
      // Move to the next item | Gehe zum nächsten Element
      curr = curr.next;
    }
    // Join all values with " -> " and return | Verbinde alle Werte mit " -> " und gib zurück
    return vals.join(" -> ");
  }

  // 🎯 BONUS Task: Method `remove(animal: Animal)` that removes all occurrences | BONUS-Aufgabe: Methode `remove(animal: Animal)`, die alle Vorkommen entfernt
  // of the specified animal from the list | des angegebenen Tiers aus der Liste
  remove(animal: Animal) {
    // Remove from head if it matches | Entferne vom Anfang, wenn es übereinstimmt
    while (this.head?.value === animal) this.head = this.head.next;
    // Remove from rest of the list | Entferne aus dem Rest der Liste
    let curr = this.head;
    // Traverse the list | Durchlaufe die Liste
    while (curr?.next) {
      // If the next item matches, skip it | Wenn das nächste Element übereinstimmt, überspringe es
      if (curr.next.value === animal) curr.next = curr.next.next;
      // Otherwise, move to the next item | Andernfalls gehe zum nächsten Element
      else curr = curr.next;
    }
  }
}

// Demo: Test the LinkedList implementation | Demo: Teste die LinkedList-Implementierung
console.log("=== AnimalList Demo ===\n");

// Create a new animal list | Erstelle eine neue Tierliste
const list = new AnimalList();

// Log what we're adding | Logge, was wir hinzufügen
console.log("Adding animals: cat, dog, bird, cat, fish");
// Add cat to the list | Füge Katze zur Liste hinzu
list.add("cat");
// Add dog to the list | Füge Hund zur Liste hinzu
list.add("dog");
// Add bird to the list | Füge Vogel zur Liste hinzu
list.add("bird");
// Add cat to the list again | Füge Katze nochmal zur Liste hinzu
list.add("cat");
// Add fish to the list | Füge Fisch zur Liste hinzu
list.add("fish");

// Display the current list | Zeige die aktuelle Liste an
console.log("List:", list.toString());
// Empty line for readability | Leerzeile für Lesbarkeit
console.log();

// Log what we're removing | Logge, was wir entfernen
console.log("Removing all 'cat' occurrences");
// Remove all cats from the list | Entferne alle Katzen aus der Liste
list.remove("cat");
// Display the list after removal | Zeige die Liste nach dem Entfernen an
console.log("List:", list.toString());
// Empty line for readability | Leerzeile für Lesbarkeit
console.log();

// Log what we're adding | Logge, was wir hinzufügen
console.log("Adding more animals: lion, tiger");
// Add lion to the list | Füge Löwe zur Liste hinzu
list.add("lion");
// Add tiger to the list | Füge Tiger zur Liste hinzu
list.add("tiger");
// Display the final list | Zeige die finale Liste an
console.log("List:", list.toString());
