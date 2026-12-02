import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long[] nums = new long[n];
        for (int i = 0; i < n; i++) {
            nums[i] = sc.nextLong();
        }

        HashMap<Long, Integer> count = new HashMap<>();   // value -> how many times we have seen it so far
        ArrayList<Long> order = new ArrayList<>();        // each value once, in the order it first appeared
        for (long num : nums) {
            if (!count.containsKey(num)) {     // first time we meet this value
                count.put(num, 0);
                order.add(num);
            }
            count.put(num, count.get(num) + 1);   // every number, new or not, adds 1 to its own count
        }

        StringBuilder output = new StringBuilder();
        for (long num : order) {
            output.append(num).append(' ').append(count.get(num)).append('\n');
        }
        System.out.print(output);
    }
}
