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
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) numbers[i] = Integer.parseInt(next());

        HashMap<Integer, Integer> count = new HashMap<>();   // count[value] = how many times the value appears
        for (int number : numbers) {
            count.put(number, count.getOrDefault(number, 0) + 1);
        }

        int answer = -1;                         // -1 means "no majority" (numbers are never negative)
        for (int value : count.keySet()) {
            if (count.get(value) > n / 2) {      // more than half: with n = 7, n / 2 = 3, so 4 or more
                answer = value;
                break;                           // only one value can be more than half
            }
        }
        System.out.println(answer);
    }
}
