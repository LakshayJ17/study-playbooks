import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {   // the next word of the input, whatever line it is on
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());       // how many numbers
        int k = Integer.parseInt(next());       // we want the k-th biggest
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = Integer.parseInt(next());

        // a min-heap: the k biggest numbers seen so far; peek() is the smallest of them
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int number : numbers) {
            heap.add(number);
            if (heap.size() > k) {         // one too many: throw away the smallest, it cannot be in the top k
                heap.poll();
            }
        }

        System.out.println(heap.peek());   // the smallest of the k biggest numbers is the k-th biggest
    }
}
