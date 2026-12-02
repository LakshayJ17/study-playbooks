import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextLong();
        }

        // prefix[i] = the sum of the first i numbers; prefix[0] = 0 (the sum of no numbers)
        long[] prefix = new long[n + 1];       // long: the totals can pass 2 * 10^9
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + nums[i];
        }

        int queries = sc.nextInt();            // how many range questions follow
        StringBuilder answers = new StringBuilder();
        for (int query = 0; query < queries; query++) {
            int left = sc.nextInt();           // positions, both ends included
            int right = sc.nextInt();
            answers.append(prefix[right + 1] - prefix[left]).append('\n');   // sum of nums[left..right]
        }
        System.out.print(answers);
    }
}
