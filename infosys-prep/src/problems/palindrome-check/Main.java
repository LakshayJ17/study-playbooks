import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine();               // the whole line, spaces and signs included
        if (s == null) s = "";

        int lo = 0, hi = s.length() - 1;        // one pointer at each end
        while (lo < hi) {
            if (!Character.isLetterOrDigit(s.charAt(lo))) {
                lo++;                           // a space or a sign on the left: skip it
            } else if (!Character.isLetterOrDigit(s.charAt(hi))) {
                hi--;                           // a space or a sign on the right: skip it
            } else if (Character.toLowerCase(s.charAt(lo)) != Character.toLowerCase(s.charAt(hi))) {
                System.out.println("NO");       // two real characters that differ: not a palindrome
                return;
            } else {
                lo++;                           // this pair matches: move both pointers inwards
                hi--;
            }
        }
        System.out.println("YES");
    }
}
