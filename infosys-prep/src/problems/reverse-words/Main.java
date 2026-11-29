import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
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
