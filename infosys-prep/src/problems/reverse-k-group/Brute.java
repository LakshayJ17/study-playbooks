// Brute force: keep the values in a plain array, reverse each full block of k inside it, print
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();     // n = how many values
        int k = sc.nextInt();     // k = the group size
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = sc.nextInt();
        }

        // n / k full blocks; the last n % k values stay as they are
        for (int group = 0; group < n / k; group++) {
            int i = group * k;                // first position of this block
            int j = group * k + k - 1;        // last position of this block
            while (i < j) {                   // swap the two ends and walk inwards
                int saved = values[i];
                values[i] = values[j];
                values[j] = saved;
                i++;
                j--;
            }
        }

        StringBuilder output = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) output.append(' ');
            output.append(values[i]);
        }
        System.out.println(output);
    }
}
