import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String word = st.nextToken();              // the word to compress (no spaces inside)
        int n = word.length();                     // how many letters

        StringBuilder compressed = new StringBuilder();   // grows the answer without copying it each time
        int start = 0;                             // where the current run of equal letters starts
        while (start < n) {
            int end = start;
            while (end < n && word.charAt(end) == word.charAt(start)) {   // move end past every letter equal to word[start]
                end++;
            }
            // now end is on the first different letter (or past the last letter)
            compressed.append(word.charAt(start)); // the letter of this run
            compressed.append(end - start);        // its length: positions start .. end-1, so end - start letters
            start = end;                           // the next run starts where this one stopped
        }

        System.out.println(compressed);
    }
}
