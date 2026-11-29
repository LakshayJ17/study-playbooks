import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) { arr[i] = sc.nextInt(); }
        for (int i = 0; i < n; i++) { dep[i] = sc.nextInt(); }

        Arrays.sort(arr);   // arrival times, sorted
        Arrays.sort(dep);   // departure times, sorted separately

        int i = 0, j = 0, platforms = 0, best = 0;
        while (i < n) {
            if (arr[i] <= dep[j]) {   // next event is an arrival (ties: arrival first)
                platforms++;
                i++;
                best = Math.max(best, platforms);
            } else {                  // next event is a departure
                platforms--;
                j++;
            }
        }
        System.out.println(best);
    }
}
