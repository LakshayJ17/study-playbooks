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

        ArrayList<Integer> leaders = new ArrayList<>();
        leaders.add(numbers[n - 1]);      // the last number has nothing to its right, so it is always a leader
        int biggest = numbers[n - 1];     // the biggest number to the right of position i (so far)
        for (int i = n - 2; i >= 0; i--) {        // walk from the second-last position down to position 0
            if (numbers[i] > biggest) {           // bigger than everything to its right: a leader
                leaders.add(numbers[i]);
                biggest = numbers[i];             // it is also the new biggest for the positions further left
            }
        }

        Collections.reverse(leaders);     // we found them right to left; print them in the row's order
        StringBuilder out = new StringBuilder();
        for (int leader : leaders) {
            if (out.length() > 0) out.append(' ');
            out.append(leader);
        }
        System.out.println(out);
    }
}
