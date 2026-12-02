import java.util.*;

public class Main {
    // Another way: a max-heap of (value, position); before reading the top, throw away tops that slid out of the window.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int width = sc.nextInt();              // width = how many numbers fit in one window
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // biggest value on top; each entry is {value, position}
        PriorityQueue<int[]> heap = new PriorityQueue<>((first, second) -> Integer.compare(second[0], first[0]));
        StringBuilder answers = new StringBuilder();
        for (int i = 0; i < n; i++) {
            heap.add(new int[]{numbers[i], i});
            if (i >= width - 1) {
                while (heap.peek()[1] <= i - width) {
                    heap.poll();               // the top has slid out of the window: throw it away only now ("lazy removal")
                }
                if (answers.length() > 0) answers.append(' ');
                answers.append(heap.peek()[0]);    // the top is the biggest value still inside the window
            }
        }
        System.out.println(answers);
    }
}
