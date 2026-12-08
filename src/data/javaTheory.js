// ============================================================================
// Core Java Theory & Quick Syntax Reference
// Focused exclusively on the essential building blocks for competitive programming:
// 1. input (Scanner & fast I/O)
// 2. linkedList (LinkedList)
// 3. array (Fixed-size arrays)
// 4. list (ArrayList / dynamic List)
// 5. queue (Queue / ArrayDeque / FIFO)
// 6. string builder (StringBuilder / mutable strings)
// 7. hashmap (HashMap / key-value mappings)
// 8. hashset (HashSet / unique elements)
// 9. stack (Stack / ArrayDeque / LIFO)
// 10. priority-queue (PriorityQueue / Min & Max Heap)
// 11. arrays-sorting (Sorting & Binary Search)
// 12. recursion-dp (Recursion & Memoization)
// ============================================================================

export const JAVA_THEORY_TOPICS = [
  {
    id: "input",
    title: "Input (Scanner)",
    category: "I/O & Basics",
    badge: "java.util.Scanner",
    brief:
      "Java reads user input from standard in (System.in) using the Scanner class. It parses primitive types and strings using regular expressions, tokenized by whitespace.",
    syntaxTable: [
      { operation: "Initialize", syntax: "Scanner sc = new Scanner(System.in);" },
      { operation: "Read Integer", syntax: "int n = sc.nextInt();" },
      { operation: "Read Double", syntax: "double d = sc.nextDouble();" },
      { operation: "Read Single Token", syntax: "String word = sc.next();" },
      { operation: "Read Full Line", syntax: "String line = sc.nextLine();" },
      { operation: "Check Next Token", syntax: "boolean has = sc.hasNextInt();" },
    ],
    gotcha:
      "When using sc.nextLine() immediately after sc.nextInt() or sc.next(), call an empty sc.nextLine() first to consume the leftover newline character.",
    example: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        // Reads tokens separated by whitespace or newlines
        Scanner sc = new Scanner(System.in);

        int count = sc.nextInt();
        String name = sc.next();
        double score = sc.nextDouble();

        System.out.println("ID: " + count + " | Student: " + name + " | Score: " + score);
        sc.close();
    }
}`,
    exampleInput: "101 Alex 94.5",
    exampleOutput: "ID: 101 | Student: Alex | Score: 94.5",
  },
  {
    id: "array",
    title: "Array",
    category: "Data Structures",
    badge: "Type[]",
    brief:
      "Fixed-size contiguous memory container storing elements of identical types. Allocated on the heap with 0-based indexing and an immutable .length property.",
    syntaxTable: [
      { operation: "Declaration", syntax: "int[] arr = new int[size];" },
      { operation: "Literal Init", syntax: "int[] arr = {10, 20, 30};" },
      { operation: "Access / Assign", syntax: "arr[0] = 5; int val = arr[0];" },
      { operation: "Array Length", syntax: "int len = arr.length; (property, no ())" },
      { operation: "2D Array", syntax: "int[][] matrix = new int[rows][cols];" },
      { operation: "Print Array", syntax: "Arrays.toString(arr);" },
    ],
    gotcha:
      "Arrays are fixed in size once created. Attempting to access an index < 0 or >= length throws ArrayIndexOutOfBoundsException.",
    example: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};

        // Modify an element
        numbers[2] = 99;

        // Print elements and length
        System.out.println("Length: " + numbers.length);
        System.out.println("Third element: " + numbers[2]);
        System.out.println("Full array: " + Arrays.toString(numbers));
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Length: 5
Third element: 99
Full array: [10, 20, 99, 40, 50]`,
  },
  {
    id: "list",
    title: "List (ArrayList)",
    category: "Collections",
    badge: "java.util.ArrayList",
    brief:
      "A resizable dynamic array implementing the List interface. It grows automatically as elements are appended and provides fast O(1) random index access.",
    syntaxTable: [
      { operation: "Declaration", syntax: "List<Integer> list = new ArrayList<>();" },
      { operation: "Add Element", syntax: "list.add(val); list.add(index, val);" },
      { operation: "Get / Set", syntax: "list.get(index); list.set(index, newVal);" },
      { operation: "Remove", syntax: "list.remove(index); list.remove(Object o);" },
      { operation: "Size & Check", syntax: "list.size(); list.isEmpty();" },
      { operation: "Contains", syntax: "boolean exists = list.contains(target);" },
    ],
    gotcha:
      "Use Integer, Double, Boolean wrapper objects instead of primitive types (e.g. List<Integer>, not List<int>).",
    example: `import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> heroes = new ArrayList<>();

        heroes.add("Iron Man");
        heroes.add("Thor");
        heroes.add("Hulk");

        heroes.set(1, "Captain America");
        heroes.remove("Hulk");

        System.out.println("Size: " + heroes.size());
        System.out.println("First Hero: " + heroes.get(0));
        System.out.println("Contains Thor? " + heroes.contains("Thor"));
        System.out.println("All Heroes: " + heroes);
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Size: 2
First Hero: Iron Man
Contains Thor? false
All Heroes: [Iron Man, Captain America]`,
  },
  {
    id: "linkedList",
    title: "LinkedList",
    category: "Collections",
    badge: "java.util.LinkedList",
    brief:
      "A doubly-linked list implementing both List and Deque interfaces. Provides O(1) insertions and deletions at both the head and tail, making it ideal for double-ended queues.",
    syntaxTable: [
      { operation: "Declaration", syntax: "LinkedList<Integer> list = new LinkedList<>();" },
      { operation: "Add Head / Tail", syntax: "list.addFirst(val); list.addLast(val);" },
      { operation: "Get Head / Tail", syntax: "list.getFirst(); list.getLast();" },
      { operation: "Remove Ends", syntax: "list.removeFirst(); list.removeLast();" },
      { operation: "Queue Operations", syntax: "list.poll(); list.offer(val); list.peek();" },
    ],
    gotcha:
      "Random index access with list.get(i) takes O(n) linear time because it traverses node pointers from the nearest end.",
    example: `import java.util.LinkedList;

public class Main {
    public static void main(String[] args) {
        LinkedList<String> deque = new LinkedList<>();

        // Add to both ends
        deque.add("Middle");
        deque.addFirst("Head");
        deque.addLast("Tail");

        System.out.println("First: " + deque.getFirst());
        System.out.println("Last: " + deque.getLast());

        // Remove from head and tail
        deque.removeFirst();
        deque.removeLast();

        System.out.println("Remaining: " + deque);
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `First: Head
Last: Tail
Remaining: [Middle]`,
  },
  {
    id: "queue",
    title: "Queue",
    category: "Collections",
    badge: "java.util.Queue",
    brief:
      "FIFO (First-In, First-Out) collection interface. Commonly implemented using ArrayDeque (fastest, cache-friendly) or LinkedList for BFS algorithms and task scheduling.",
    syntaxTable: [
      { operation: "Declaration", syntax: "Queue<Integer> q = new ArrayDeque<>();" },
      { operation: "Enqueue", syntax: "q.offer(val); (returns false if capacity full)" },
      { operation: "Dequeue", syntax: "int front = q.poll(); (returns null if empty)" },
      { operation: "Inspect Front", syntax: "int front = q.peek(); (does not remove)" },
      { operation: "Size & Empty", syntax: "q.size(); q.isEmpty();" },
    ],
    gotcha:
      "Prefer offer(), poll(), and peek() over add(), remove(), and element() because they return special values (false/null) instead of throwing NoSuchElementException.",
    example: `import java.util.ArrayDeque;
import java.util.Queue;

public class Main {
    public static void main(String[] args) {
        Queue<String> tasks = new ArrayDeque<>();

        // Enqueue items
        tasks.offer("Task A");
        tasks.offer("Task B");
        tasks.offer("Task C");

        System.out.println("Front task: " + tasks.peek());

        // Dequeue items in FIFO order
        while (!tasks.isEmpty()) {
            System.out.println("Executing: " + tasks.poll());
        }
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Front task: Task A
Executing: Task A
Executing: Task B
Executing: Task C`,
  },
  {
    id: "string-builder",
    title: "StringBuilder",
    category: "Strings",
    badge: "java.lang.StringBuilder",
    brief:
      "A mutable sequence of characters. Standard Java Strings are immutable; repeated concatenation (+ in loops) allocates O(n^2) garbage. StringBuilder operates in-place in amortized O(1) time.",
    syntaxTable: [
      { operation: "Declaration", syntax: "StringBuilder sb = new StringBuilder();" },
      { operation: "Append", syntax: "sb.append(\"text\"); sb.append(123);" },
      { operation: "Insert", syntax: "sb.insert(index, \"text\");" },
      { operation: "Delete", syntax: "sb.delete(start, end); sb.deleteCharAt(i);" },
      { operation: "Reverse In-Place", syntax: "sb.reverse();" },
      { operation: "Convert to String", syntax: "String res = sb.toString();" },
    ],
    gotcha:
      "StringBuilder is not thread-safe. Use StringBuffer only if multi-threaded synchronization is strictly required.",
    example: `public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Code");

        sb.append("Clash");
        sb.insert(4, " "); // "Code Clash"
        System.out.println("Appended: " + sb.toString());

        sb.reverse();
        System.out.println("Reversed: " + sb.toString());

        sb.reverse();
        sb.setCharAt(4, '-'); // "Code-Clash"
        System.out.println("Final: " + sb.toString());
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Appended: Code Clash
Reversed: hsalC edoC
Final: Code-Clash`,
  },
  {
    id: "hashmap",
    title: "HashMap",
    category: "Collections",
    badge: "java.util.HashMap",
    brief:
      "Key-value associative map based on hash codes. Delivers O(1) average time complexity for insertions, deletions, and retrievals. Keys are unique; values may repeat.",
    syntaxTable: [
      { operation: "Declaration", syntax: "Map<String, Integer> map = new HashMap<>();" },
      { operation: "Put Entry", syntax: "map.put(key, value);" },
      { operation: "Get Value", syntax: "map.get(key); (null if not found)" },
      { operation: "Get or Default", syntax: "map.getOrDefault(key, defaultVal);" },
      { operation: "Check Key / Value", syntax: "map.containsKey(key); map.containsValue(v);" },
      { operation: "Remove", syntax: "map.remove(key);" },
      { operation: "Iterate Entries", syntax: "for (Map.Entry<K, V> e : map.entrySet())" },
    ],
    gotcha:
      "HashMap does not preserve insertion order. If ordering matters, use LinkedHashMap (insertion order) or TreeMap (sorted natural key order).",
    example: `import java.util.HashMap;
import java.util.Map;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> freq = new HashMap<>();
        String[] words = {"apple", "banana", "apple", "cherry", "banana", "apple"};

        // Frequency counter pattern
        for (String w : words) {
            freq.put(w, freq.getOrDefault(w, 0) + 1);
        }

        System.out.println("Apple count: " + freq.get("Apple")); // null (case-sensitive)
        System.out.println("apple count: " + freq.get("apple")); // 3
        System.out.println("All entries: " + freq);
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Apple count: null
apple count: 3
All entries: {banana=2, apple=3, cherry=1}`,
  },
  {
    id: "hashset",
    title: "HashSet",
    category: "Collections",
    badge: "java.util.HashSet",
    brief:
      "A collection of unique elements backed by an internal HashMap. Automatically rejects duplicate values and offers O(1) average time complexity for add, contains, and remove.",
    syntaxTable: [
      { operation: "Declaration", syntax: "Set<Integer> set = new HashSet<>();" },
      { operation: "Add Element", syntax: "boolean added = set.add(val); (false if dup)" },
      { operation: "Lookup Element", syntax: "boolean exists = set.contains(val);" },
      { operation: "Remove", syntax: "set.remove(val);" },
      { operation: "Size & Clear", syntax: "set.size(); set.clear();" },
      { operation: "Intersection", syntax: "setA.retainAll(setB); (keeps common)" },
    ],
    gotcha:
      "HashSet does not guarantee any order of iteration. Elements must have correct equals() and hashCode() implementations.",
    example: `import java.util.HashSet;
import java.util.Set;

public class Main {
    public static void main(String[] args) {
        Set<Integer> uniqueNums = new HashSet<>();

        uniqueNums.add(10);
        uniqueNums.add(20);
        uniqueNums.add(30);

        // Attempting to add a duplicate
        boolean isAddedAgain = uniqueNums.add(10);

        System.out.println("Duplicate 10 added? " + isAddedAgain);
        System.out.println("Total unique items: " + uniqueNums.size());
        System.out.println("Contains 20? " + uniqueNums.contains(20));

        uniqueNums.remove(20);
        System.out.println("After removing 20: " + uniqueNums);
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Duplicate 10 added? false
Total unique items: 3
Contains 20? true
After removing 20: [10, 30]`,
  },
  {
    id: "stack",
    title: "Stack (ArrayDeque)",
    category: "Data Structures",
    badge: "java.util.ArrayDeque",
    brief:
      "Last-In-First-Out (LIFO) structure ideal for balanced parentheses, expression evaluation, undo history, and monotonic stack problems. Prefer ArrayDeque over legacy java.util.Stack.",
    syntaxTable: [
      { operation: "Declaration", syntax: "Deque<Integer> stack = new ArrayDeque<>();" },
      { operation: "Push Top", syntax: "stack.push(val);" },
      { operation: "Pop Top", syntax: "int top = stack.pop();" },
      { operation: "Peek Top", syntax: "int top = stack.peek();" },
      { operation: "Empty & Size", syntax: "stack.isEmpty(); stack.size();" },
    ],
    gotcha:
      "Always check !stack.isEmpty() before calling pop() or peek(), otherwise ArrayDeque throws NoSuchElementException.",
    example: `import java.util.ArrayDeque;
import java.util.Deque;

public class Main {
    public static void main(String[] args) {
        Deque<Integer> stack = new ArrayDeque<>();

        stack.push(10);
        stack.push(20);
        stack.push(30);

        System.out.println("Top element: " + stack.peek());
        System.out.println("Popped: " + stack.pop());
        System.out.println("New top: " + stack.peek());
        System.out.println("Remaining size: " + stack.size());
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Top element: 30
Popped: 30
New top: 20
Remaining size: 2`,
  },
  {
    id: "priority-queue",
    title: "PriorityQueue (Heap)",
    category: "Collections",
    badge: "java.util.PriorityQueue",
    brief:
      "A binary heap that always retrieves the smallest element first (Min-Heap) by default in O(log n) insertion and removal. Pass Collections.reverseOrder() for a Max-Heap.",
    syntaxTable: [
      { operation: "Min-Heap", syntax: "PriorityQueue<Integer> pq = new PriorityQueue<>();" },
      { operation: "Max-Heap", syntax: "PriorityQueue<Integer> max = new PriorityQueue<>(Collections.reverseOrder());" },
      { operation: "Insert", syntax: "pq.offer(val);" },
      { operation: "Remove Top", syntax: "int top = pq.poll();" },
      { operation: "Peek Top", syntax: "int top = pq.peek();" },
      { operation: "Custom Order", syntax: "new PriorityQueue<>((a, b) -> a[0] - b[0]);" },
    ],
    gotcha:
      "Iterating over a PriorityQueue with for-each does NOT visit elements in sorted order — repeatedly call pq.poll() to extract elements in priority order.",
    example: `import java.util.Collections;
import java.util.PriorityQueue;

public class Main {
    public static void main(String[] args) {
        PriorityQueue<Integer> minHeap = new PriorityQueue<>();
        minHeap.offer(30);
        minHeap.offer(10);
        minHeap.offer(20);

        System.out.println("Min peek: " + minHeap.peek());
        System.out.println("Min poll: " + minHeap.poll());
        System.out.println("Next min: " + minHeap.poll());

        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        maxHeap.offer(30);
        maxHeap.offer(10);
        maxHeap.offer(20);
        System.out.println("Max peek: " + maxHeap.peek());
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Min peek: 10
Min poll: 10
Next min: 20
Max peek: 30`,
  },
  {
    id: "arrays-sorting",
    title: "Sorting & Binary Search",
    category: "Algorithms",
    badge: "java.util.Arrays",
    brief:
      "Built-in sorting and O(log n) binary search utilities. Arrays.sort() uses Dual-Pivot Quicksort for primitives and TimSort for objects; custom comparators let you sort intervals or pairs cleanly.",
    syntaxTable: [
      { operation: "Sort Array", syntax: "Arrays.sort(arr);" },
      { operation: "Sort List", syntax: "Collections.sort(list); list.sort(cmp);" },
      { operation: "Custom 2D Sort", syntax: "Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));" },
      { operation: "Binary Search", syntax: "int idx = Arrays.binarySearch(sortedArr, target);" },
      { operation: "Fill Array", syntax: "Arrays.fill(dp, -1);" },
    ],
    gotcha:
      "Avoid writing (a, b) -> a - b in comparators when values can be large negative/positive integers — use Integer.compare(a, b) to prevent integer overflow.",
    example: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] nums = {5, 2, 9, 1, 7};
        Arrays.sort(nums);

        int idx = Arrays.binarySearch(nums, 7);
        System.out.println("Sorted: " + Arrays.toString(nums));
        System.out.println("Index of 7: " + idx);
    }
}`,
    exampleInput: "(none)",
    exampleOutput: `Sorted: [1, 2, 5, 7, 9]
Index of 7: 3`,
  },
  {
    id: "recursion-dp",
    title: "Recursion & Memoization",
    category: "Algorithms",
    badge: "Dynamic Programming",
    brief:
      "Break a problem into smaller overlapping subproblems with a clear base case. Caching subproblem results in a memo array turns exponential O(2^n) recursion into linear or polynomial time.",
    syntaxTable: [
      { operation: "Base Case", syntax: "if (n <= 1) return n;" },
      { operation: "Init Memo", syntax: "int[] memo = new int[n + 1]; Arrays.fill(memo, -1);" },
      { operation: "Cache Check", syntax: "if (memo[n] != -1) return memo[n];" },
      { operation: "Store Result", syntax: "return memo[n] = solve(n - 1) + solve(n - 2);" },
    ],
    gotcha:
      "Deep recursion (> 10,000 frames) can throw StackOverflowError in Java — prefer iterative bottom-up DP tables for large constraints.",
    example: `import java.util.Arrays;

public class Main {
    static long fib(int n, long[] memo) {
        if (n <= 1) return n;
        if (memo[n] != -1) return memo[n];
        return memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
    }

    public static void main(String[] args) {
        int n = 10;
        long[] memo = new long[n + 1];
        Arrays.fill(memo, -1);
        System.out.println("F(10) = " + fib(n, memo));
    }
}`,
    exampleInput: "(none)",
    exampleOutput: "F(10) = 55",
  },
];
