import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());

        int n = Integer.parseInt(st.nextToken());
        String[] nums = new String[n];
        for (int i = 0; i < n; i++) nums[i] = st.nextToken();   // keep them as strings

        // a goes first if a+b is bigger than b+a
        Arrays.sort(nums, (a, b) -> (b + a).compareTo(a + b));

        StringBuilder result = new StringBuilder();
        for (String s : nums) result.append(s);

        if (result.charAt(0) == '0') System.out.println("0");   // every number was 0
        else System.out.println(result);
    }
}
