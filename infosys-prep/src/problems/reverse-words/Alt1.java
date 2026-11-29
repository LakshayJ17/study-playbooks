import java.util.*;

public class Main {
    // Another way: walk the line from the right by hand, cutting out each word without split().
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();

        StringBuilder out = new StringBuilder();
        int i = line.length() - 1;
        while (i >= 0) {
            if (line.charAt(i) == ' ') {
                i--;                                   // a space between words: skip it
                continue;
            }
            int end = i;                               // the last letter of a word
            while (i >= 0 && line.charAt(i) != ' ') {
                i--;                                   // walk left until the space before the word (or the start)
            }
            if (out.length() > 0) out.append(' ');     // a space before every word except the first one we add
            out.append(line.substring(i + 1, end + 1)); // the word is line[i+1 .. end]
        }
        System.out.println(out);
    }
}
