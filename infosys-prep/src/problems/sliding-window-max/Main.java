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
        int n = Integer.parseInt(next());       // n = how many numbers
        int width = Integer.parseInt(next());   // width = how many numbers fit in one window
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = Integer.parseInt(next());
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
