import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        int k = sc.nextInt();                   // we want the k-th biggest
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextInt();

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
