// Brute force: count the run at the front of the word, write it, cut it off, repeat
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();                   // the word to compress

        StringBuilder compressed = new StringBuilder();
        while (word.length() > 0) {                // until no letters are left
            int count = 1;                         // how many copies of word[0] stand at the front
            while (count < word.length() && word.charAt(count) == word.charAt(0)) count++;
            compressed.append(word.charAt(0)).append(count);   // the letter and its run length
            word = word.substring(count);          // cut the run off (this copies the rest)
        }

        System.out.println(compressed);
    }
}
