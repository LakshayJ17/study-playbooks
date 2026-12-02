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
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = Integer.parseInt(next());
        }

        int largest = -1;  // the largest value so far (-1 = none yet; every number is at least 1)
        int second = -1;   // the largest value that is SMALLER than largest (-1 = none yet)
        for (int number : numbers) {
            if (number > largest) {
                second = largest;      // the old largest becomes the runner-up
                largest = number;
            } else if (number < largest && number > second) {
                second = number;       // not a new largest, but a better runner-up
            }
            // number == largest: another copy of the largest, it changes nothing
        }
        System.out.println(second);
    }
}
