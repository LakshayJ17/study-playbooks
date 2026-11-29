/* Lab 08 · An LRU cache, built two ways

What it shows: an LRU cache made from LinkedHashMap, then from scratch with a HashMap and a
               doubly linked list; both replay the same accesses and print hits, misses and evictions.
Run it:  java 08_lru_cache.java
Needs:   Java 17 or newer (the free JDK)
*/
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Random;

public class LruCacheLab {

    /* Both caches offer the same three operations. */
    interface Cache {
        String get(String key);                  // the value, or null on a miss
        String put(String key, String value);    // the key it evicted, or null
        String contents();                       // keys, least recently used first
    }

    /* Version 1: LinkedHashMap keeps the order for us.
       accessOrder = true  -> every get moves the key to the end (LRU)
       accessOrder = false -> keys stay in arrival order (FIFO) */
    static class LinkedHashMapCache implements Cache {
        private final LinkedHashMap<String, String> map;
        private String evicted;

        LinkedHashMapCache(int capacity, boolean accessOrder) {
            map = new LinkedHashMap<>(16, 0.75f, accessOrder) {
                @Override
                protected boolean removeEldestEntry(Map.Entry<String, String> eldest) {
                    if (size() > capacity) {         // called after every put
                        evicted = eldest.getKey();   // the eldest is at the front
                        return true;
                    }
                    return false;
                }
            };
        }

        public String get(String key) { return map.get(key); }

        public String put(String key, String value) {
            evicted = null;
            map.put(key, value);
            return evicted;
        }

        public String contents() { return map.keySet().toString(); }
    }

    /* Version 2: by hand. The HashMap finds a node in O(1); the linked list keeps the order.
       head <-> most recent ... least recent <-> tail  (head and tail are empty markers) */
    static class Node {
        String key, value;
        Node prev, next;
        Node(String key, String value) { this.key = key; this.value = value; }
    }

    static class HandMadeLru implements Cache {
        private final int capacity;
        private final Map<String, Node> map = new HashMap<>();
        private final Node head = new Node(null, null);
        private final Node tail = new Node(null, null);

        HandMadeLru(int capacity) {
            this.capacity = capacity;
            head.next = tail;
            tail.prev = head;
        }

        public String get(String key) {
            Node n = map.get(key);
            if (n == null) return null;
            unlink(n);
            addFront(n);                     // used just now: move to the front
            return n.value;
        }

        public String put(String key, String value) {
            Node n = map.get(key);
            if (n != null) {                 // already there: update and move to the front
                n.value = value;
                unlink(n);
                addFront(n);
                return null;
            }
            String evictedKey = null;
            if (map.size() == capacity) {    // full: drop the node at the back
                Node lru = tail.prev;
                unlink(lru);
                map.remove(lru.key);
                evictedKey = lru.key;
            }
            n = new Node(key, value);
            addFront(n);
            map.put(key, n);
            return evictedKey;
        }

        private void unlink(Node n) {
            n.prev.next = n.next;
            n.next.prev = n.prev;
        }

        private void addFront(Node n) {
            n.next = head.next;
            n.prev = head;
            head.next.prev = n;
            head.next = n;
        }

        public String contents() {          // walk from the back so the order matches LinkedHashMap
            StringBuilder sb = new StringBuilder("[");
            for (Node n = tail.prev; n != head; n = n.prev) {
                sb.append(n.key);
                if (n.prev != head) sb.append(", ");
            }
            return sb.append("]").toString();
        }
    }

    static String loadFromDatabase(String key) { return "value of " + key; }

    /* Replays the accesses as cache-aside: try the cache, on a miss load and put. Returns hits. */
    static int replay(String title, Cache cache, String[] accesses, boolean print) {
        int hits = 0, misses = 0, evictions = 0;
        if (print) System.out.println("\n" + title);
        for (String key : accesses) {
            String note;
            if (cache.get(key) != null) {
                hits++;
                note = "hit";
            } else {
                misses++;
                String gone = cache.put(key, loadFromDatabase(key));
                if (gone != null) evictions++;
                note = gone == null ? "miss, loaded" : "miss, loaded, evicted " + gone;
            }
            if (print) System.out.printf("  get %-3s -> %-26s cache %s%n", key, note, cache.contents());
        }
        if (print) {
            System.out.printf("%s: hits %d, misses %d, evictions %d, hit ratio %d%%%n",
                    title, hits, misses, evictions, 100 * hits / accesses.length);
        }
        return hits;
    }

    public static void main(String[] args) {
        String[] accesses = "A B C A B D A B E A".split(" ");
        System.out.println("Capacity 3, accesses: " + String.join(" ", accesses));
        System.out.println("(cache contents are printed least recently used first)");

        int a = replay("LinkedHashMap LRU", new LinkedHashMapCache(3, true), accesses, true);
        int b = replay("Hand-made LRU", new HandMadeLru(3), accesses, true);
        replay("LinkedHashMap FIFO", new LinkedHashMapCache(3, false), accesses, true);
        System.out.println("\nBoth LRU versions agree: " + (a == b ? "yes" : "NO"));

        // A bigger test: 10,000 accesses over 50 keys, where low numbers are popular.
        Random random = new Random(42);              // fixed seed: same output every run
        String[] many = new String[10_000];
        for (int i = 0; i < many.length; i++) {
            int k = Math.min(random.nextInt(50), Math.min(random.nextInt(50), random.nextInt(50)));
            many[i] = "k" + k;
        }
        int lruA = replay("", new LinkedHashMapCache(10, true), many, false);
        int lruB = replay("", new HandMadeLru(10), many, false);
        int fifo = replay("", new LinkedHashMapCache(10, false), many, false);
        System.out.println("\n10,000 skewed accesses, capacity 10:");
        System.out.printf(Locale.ROOT, "  LinkedHashMap LRU hits: %d (%.1f%%)%n", lruA, 100.0 * lruA / many.length);
        System.out.printf(Locale.ROOT, "  Hand-made LRU hits:     %d (%.1f%%)%n", lruB, 100.0 * lruB / many.length);
        System.out.printf(Locale.ROOT, "  FIFO hits:              %d (%.1f%%)%n", fifo, 100.0 * fifo / many.length);
        System.out.println("Large test agrees: " + (lruA == lruB ? "yes" : "NO"));
        System.out.println("With independent random accesses LRU and FIFO score about the same;");
        System.out.println("LRU wins when a key used recently is used again soon, as in the short run above.");
    }
}
