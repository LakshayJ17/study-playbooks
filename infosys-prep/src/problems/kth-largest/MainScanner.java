import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // a min-heap: the k biggest numbers seen so far; peek() is the smallest of them
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int x : a) {
            heap.add(x);
            if (heap.size() > k) {         // one too many: throw away the smallest, it cannot be in the top k
                heap.poll();
            }
        }

        System.out.println(heap.peek());   // the smallest of the k biggest numbers is the k-th biggest
    }
}
