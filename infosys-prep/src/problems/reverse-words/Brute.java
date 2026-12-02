// Brute force: take the words from the left and glue each one to the FRONT of the answer
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();                    // the WHOLE line
        String[] words = line.trim().split("\\s+");     // cut at every run of spaces

        String answer = "";
        for (String word : words) {                     // the words from left to right
            if (answer.isEmpty()) answer = word;        // the first word
            else answer = word + " " + answer;          // glue in front: this copies the whole answer so far
        }
        System.out.println(answer);
    }
}
