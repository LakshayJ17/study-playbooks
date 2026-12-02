import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();   // nextLine() reads the WHOLE line; next() would read only one word
        // trim() removes the spaces at both ends; "\\s+" cuts at one OR MORE spaces in a row
        String[] words = line.trim().split("\\s+");

        StringBuilder backwards = new StringBuilder();   // the words from last to first
        for (int i = words.length - 1; i >= 0; i--) {    // i = position of a word, from the last one back to 0
            backwards.append(words[i]);
            if (i > 0) backwards.append(' ');            // a space between words, none after the last one
        }
        System.out.println(backwards);
    }
}
