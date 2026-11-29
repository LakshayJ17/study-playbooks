import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); long energy = (long) in.nval;
        in.nextToken(); int n = (int) in.nval;
        Integer[] drain = new Integer[n];
        for (int i = 0; i < n; i++) { in.nextToken(); drain[i] = (int) in.nval; }

        // strongest exercises first: each one removes the most energy
        Arrays.sort(drain, Collections.reverseOrder());

        int count = 0;
        for (int d : drain) {
            for (int t = 0; t < 2; t++) {   // each exercise can be done at most twice (t = 0, then t = 1)
                energy -= d;
                count++;
                if (energy <= 0) {          // tired: done
                    System.out.println(count);
                    return;
                }
            }
        }
        System.out.println(-1);             // used everything twice and still not tired
    }
}
