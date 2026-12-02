import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String first = br.readLine().trim();     // the first word
        String second = br.readLine().trim();    // the second word

        if (first.length() != second.length()) {
            System.out.println("NO");            // different lengths can never use the same letters
            return;
        }

        int[] count = new int[26];               // count[0] is the box for 'a', count[1] for 'b', ..., count[25] for 'z'
        for (char letter : first.toCharArray()) count[letter - 'a']++;    // the first word puts its letters in
        for (char letter : second.toCharArray()) count[letter - 'a']--;   // the second word takes its letters out

        String answer = "YES";
        for (int box : count) {
            if (box != 0) answer = "NO";         // some letter appears a different number of times
        }
        System.out.println(answer);
    }
}
