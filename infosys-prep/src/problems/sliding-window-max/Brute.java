// Brute force: for every window, scan its numbers for the biggest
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

        StringBuilder answers = new StringBuilder();
        for (int start = 0; start + width <= n; start++) {   // the window is positions start .. start + width - 1
            int biggest = numbers[start];
            for (int j = start + 1; j < start + width; j++) {
                if (numbers[j] > biggest) biggest = numbers[j];
            }
            if (start > 0) answers.append(' ');
            answers.append(biggest);
        }
        System.out.println(answers);
    }
}
