import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) { in.nextToken(); arr[i] = (int) in.nval; }
        for (int i = 0; i < n; i++) { in.nextToken(); dep[i] = (int) in.nval; }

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
