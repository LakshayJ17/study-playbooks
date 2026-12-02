import java.util.*;

public class Main {
    // Another way: cut the list into blocks of width; a window = the tail of one block + the head of the next.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // n = how many numbers
        int width = sc.nextInt();              // width = how many numbers fit in one window
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int[] leftMax = new int[n];     // leftMax[i] = biggest from the start of i's block up to i
        for (int i = 0; i < n; i++) {
            leftMax[i] = (i % width == 0) ? numbers[i] : Math.max(leftMax[i - 1], numbers[i]);
        }
        int[] rightMax = new int[n];    // rightMax[i] = biggest from i up to the end of i's block
        for (int i = n - 1; i >= 0; i--) {
            rightMax[i] = (i == n - 1 || (i + 1) % width == 0) ? numbers[i] : Math.max(rightMax[i + 1], numbers[i]);
        }

        StringBuilder answers = new StringBuilder();
        for (int i = 0; i + width - 1 < n; i++) {
            if (i > 0) answers.append(' ');
            answers.append(Math.max(rightMax[i], leftMax[i + width - 1]));   // tail of one block, head of the next
        }
        System.out.println(answers);
    }
}
