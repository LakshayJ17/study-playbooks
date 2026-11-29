import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] nums = new String[n];
        for (int i = 0; i < n; i++) nums[i] = sc.next();   // keep them as strings

        // a goes first if a+b is bigger than b+a
        Arrays.sort(nums, (a, b) -> (b + a).compareTo(a + b));

        StringBuilder result = new StringBuilder();
        for (String s : nums) result.append(s);

        if (result.charAt(0) == '0') System.out.println("0");   // every number was 0
        else System.out.println(result);
    }
}
