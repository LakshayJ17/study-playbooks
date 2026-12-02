import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();                // the whole line, spaces and signs included
        if (line == null) line = "";

        int left = 0, right = line.length() - 1;    // one position at each end
        String answer = "YES";
        while (left < right) {
            if (!Character.isLetterOrDigit(line.charAt(left))) {
                left++;                             // a space or a sign on the left: skip it
            } else if (!Character.isLetterOrDigit(line.charAt(right))) {
                right--;                            // a space or a sign on the right: skip it
            } else if (Character.toLowerCase(line.charAt(left)) != Character.toLowerCase(line.charAt(right))) {
                answer = "NO";                      // two real characters that differ: not a palindrome
                break;
            } else {
                left++;                             // this pair matches: move both inwards
                right--;
            }
        }
        System.out.println(answer);
    }
}
