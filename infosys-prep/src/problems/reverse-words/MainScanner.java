import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();   // nextLine() reads the WHOLE line; next() would read only one word
        // trim() removes the spaces at both ends; "\\s+" cuts at one OR MORE spaces in a row
        String[] words = line.trim().split("\\s+");

        StringBuilder out = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {   // from the last word back to the first
            out.append(words[i]);
            if (i > 0) out.append(' ');                 // a space between words, none after the last one
        }
        System.out.println(out);
    }
}
