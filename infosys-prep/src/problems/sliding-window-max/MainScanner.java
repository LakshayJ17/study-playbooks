import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int width = sc.nextInt();              // width = how many numbers fit in one window
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        // candidates: positions that may still be the biggest of some window.
        // Their values fall from front to back, so the biggest of the window is always at the front.
        ArrayDeque<Integer> candidates = new ArrayDeque<>();
        StringBuilder answers = new StringBuilder();
        for (int i = 0; i < n; i++) {                  // the window is now positions i - width + 1 .. i
            if (!candidates.isEmpty() && candidates.peekFirst() <= i - width) {
                candidates.pollFirst();                // the front position has slid out of the window
            }
            while (!candidates.isEmpty() && numbers[candidates.peekLast()] <= numbers[i]) {
                candidates.pollLast();                 // a smaller (or equal) number before this one can never be the biggest again
            }
            candidates.addLast(i);
            if (i >= width - 1) {
                if (answers.length() > 0) answers.append(' ');
                answers.append(numbers[candidates.peekFirst()]);   // the window is full: its biggest sits at the front
            }
        }
        System.out.println(answers);
    }
}
