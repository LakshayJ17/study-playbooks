import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;     // how many numbers
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            nums[i] = (long) in.nval;
        }

        // prefix[i] = the sum of the first i numbers; prefix[0] = 0 (the sum of no numbers)
        long[] prefix = new long[n + 1];       // long: the totals can pass 2 * 10^9
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + nums[i];
        }

        in.nextToken(); int queries = (int) in.nval;   // how many range questions follow
        StringBuilder answers = new StringBuilder();
        for (int query = 0; query < queries; query++) {
            in.nextToken(); int left = (int) in.nval;   // positions, both ends included
            in.nextToken(); int right = (int) in.nval;
            answers.append(prefix[right + 1] - prefix[left]).append('\n');   // sum of nums[left..right]
        }
        System.out.print(answers);
    }
}
