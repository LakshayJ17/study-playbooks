import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String s = st.nextToken();

        // pass 1: count every character (256 slots cover all ASCII characters)
        int[] count = new int[256];
        for (char ch : s.toCharArray()) count[ch]++;

        // pass 2: the first character (in word order) with count 1 wins
        for (char ch : s.toCharArray()) {
            if (count[ch] == 1) {
                System.out.println(ch);
                return;
            }
        }
        System.out.println(-1);
    }
}
