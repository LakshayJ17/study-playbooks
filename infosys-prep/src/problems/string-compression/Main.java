import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String s = st.nextToken();
        int n = s.length();

        StringBuilder out = new StringBuilder();   // grows the answer without copying it each time
        int i = 0;                                 // where the current run of equal letters starts
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) {   // move j past every letter equal to s[i]
                j++;
            }
            out.append(s.charAt(i));               // the letter of this run
            out.append(j - i);                     // its length: places i .. j-1, so j - i letters
            i = j;                                 // the next run starts where this one stopped
        }

        System.out.println(out);
    }
}
