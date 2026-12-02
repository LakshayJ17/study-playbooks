import java.util.*;

public class Main {
    // Another way: walk the line from the right by hand, cutting out each word without split().
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();                   // the WHOLE line, spaces too

        StringBuilder backwards = new StringBuilder();  // the words from last to first
        int i = line.length() - 1;                     // i = the position we are looking at, moving left
        while (i >= 0) {
            if (line.charAt(i) == ' ') {
                i--;                                   // a space between words: skip it
                continue;
            }
            int end = i;                               // the position of the last letter of a word
            while (i >= 0 && line.charAt(i) != ' ') {
                i--;                                   // walk left until the space before the word (or past the start)
            }
            if (backwards.length() > 0) backwards.append(' ');   // a space before every word except the first one we add
            backwards.append(line.substring(i + 1, end + 1));    // the word runs from position i + 1 to position end
        }
        System.out.println(backwards);
    }
}
