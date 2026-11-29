import java.util.*;

public class Main {
    // Another way: a max-heap of (value, index); before reading the top, throw away tops that slid out of the window.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // biggest value on top; each entry is {value, index}
        PriorityQueue<int[]> heap = new PriorityQueue<>((p, q) -> Integer.compare(q[0], p[0]));
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            heap.add(new int[]{a[i], i});
            if (i >= k - 1) {
                while (heap.peek()[1] <= i - k) {
                    heap.poll();                       // the top is outside the window: throw it away now (lazy removal)
                }
                if (out.length() > 0) out.append(' ');
                out.append(heap.peek()[0]);            // the top is the biggest value still inside the window
            }
        }
        System.out.println(out);
    }
}
