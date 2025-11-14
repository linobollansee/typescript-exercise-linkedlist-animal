# 🔗 TypeScript Exercise: LinkedList (Animal) | TypeScript-Übung: LinkedList (Tiere)

[English](#english) | [Deutsch](#deutsch)

---

## English

A TypeScript implementation of a singly linked list data structure for managing animals. This project demonstrates fundamental linked list operations including adding, removing, and displaying elements.

### 📋 Features

- **AnimalListItem**: Individual node class with value and next pointer
- **AnimalList**: Linked list manager with add, remove, and display methods
- **Type-safe**: Full TypeScript implementation with proper typing
- **Complete implementation**: Includes all core operations plus bonus remove method

### 🚀 Getting Started

#### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

#### Installation

1. Clone the repository or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

#### Running the Project

**Development mode** (compile and run):

```bash
npm run dev
```

**Build only**:

```bash
npm run build
```

**Run compiled code**:

```bash
npm start
```

### 📦 Project Structure

```
typescript-exercise-linkedlist-animal/
├── src/
│   └── index.ts          # Main implementation file
├── CHALLENGE.md          # Exercise requirements
├── package.json          # Project configuration
├── tsconfig.json         # TypeScript configuration
└── README.md            # This file
```

### 💻 Implementation Details

#### AnimalListItem Class

Represents a single node in the linked list:

- `value: Animal` - stores the animal (string)
- `next: AnimalListItem | null` - pointer to the next node
- Constructor initializes the value

#### AnimalList Class

Manages the linked list with the following methods:

- `add(animal: Animal)` - Appends an animal to the end of the list
- `toString()` - Returns a string representation (e.g., "cat -> dog -> bird")
- `remove(animal: Animal)` - Removes all occurrences of the specified animal (bonus feature)

#### Example Usage

```typescript
const list = new AnimalList();
list.add("cat");
list.add("dog");
list.add("bird");

console.log(list.toString()); // Output: cat -> dog -> bird

list.remove("dog");
console.log(list.toString()); // Output: cat -> bird
```

### 🎯 Exercise Tasks

✅ **Task I**: Implement `AnimalListItem` class with value, next, and constructor  
✅ **Task II**: Implement `AnimalList` class with head, toString(), and add() methods  
✅ **Bonus**: Implement remove() method to delete all occurrences of an animal

### 📄 License

ISC

### 👤 Author

Created as a TypeScript learning exercise

---

## Deutsch

Eine TypeScript-Implementierung einer einfach verketteten Liste zur Verwaltung von Tieren. Dieses Projekt demonstriert grundlegende Operationen mit verketteten Listen, einschließlich Hinzufügen, Entfernen und Anzeigen von Elementen.

### 📋 Funktionen

- **AnimalListItem**: Einzelne Knotenklasse mit Wert und Next-Zeiger
- **AnimalList**: Verwalter für verkettete Listen mit Hinzufügen-, Entfernen- und Anzeigen-Methoden
- **Typsicher**: Vollständige TypeScript-Implementierung mit korrekter Typisierung
- **Vollständige Implementierung**: Enthält alle Kernoperationen plus Bonus-Entfernen-Methode

### 🚀 Erste Schritte

#### Voraussetzungen

- Node.js (v14 oder höher)
- npm oder yarn

#### Installation

1. Repository klonen oder Projektdateien herunterladen
2. Abhängigkeiten installieren:
   ```bash
   npm install
   ```

#### Projekt ausführen

**Entwicklungsmodus** (kompilieren und ausführen):

```bash
npm run dev
```

**Nur kompilieren**:

```bash
npm run build
```

**Kompilierten Code ausführen**:

```bash
npm start
```

### 📦 Projektstruktur

```
typescript-exercise-linkedlist-animal/
├── src/
│   └── index.ts          # Hauptimplementierungsdatei
├── CHALLENGE.md          # Übungsanforderungen
├── package.json          # Projektkonfiguration
├── tsconfig.json         # TypeScript-Konfiguration
└── README.md            # Diese Datei
```

### 💻 Implementierungsdetails

#### AnimalListItem-Klasse

Repräsentiert einen einzelnen Knoten in der verketteten Liste:

- `value: Animal` - speichert das Tier (String)
- `next: AnimalListItem | null` - Zeiger auf den nächsten Knoten
- Konstruktor initialisiert den Wert

#### AnimalList-Klasse

Verwaltet die verkettete Liste mit folgenden Methoden:

- `add(animal: Animal)` - Fügt ein Tier am Ende der Liste hinzu
- `toString()` - Gibt eine String-Darstellung zurück (z.B. "cat -> dog -> bird")
- `remove(animal: Animal)` - Entfernt alle Vorkommen des angegebenen Tieres (Bonus-Feature)

#### Beispielverwendung

```typescript
const list = new AnimalList();
list.add("cat");
list.add("dog");
list.add("bird");

console.log(list.toString()); // Ausgabe: cat -> dog -> bird

list.remove("dog");
console.log(list.toString()); // Ausgabe: cat -> bird
```

### 🎯 Übungsaufgaben

✅ **Aufgabe I**: Implementiere die `AnimalListItem`-Klasse mit value, next und Konstruktor  
✅ **Aufgabe II**: Implementiere die `AnimalList`-Klasse mit head, toString() und add() Methoden  
✅ **Bonus**: Implementiere die remove()-Methode zum Löschen aller Vorkommen eines Tieres

### 📄 Lizenz

ISC

### 👤 Autor

Erstellt als TypeScript-Lernübung
