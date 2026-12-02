import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        String number = st.nextToken();        // the number, read as a word (it can be 100 digits long)
        char digit = st.nextToken().charAt(0); // the digit to remove

        int removeAt = -1;                     // the position we will delete; -1 = none chosen yet
        for (int i = 0; i < number.length(); i++) {
            if (number.charAt(i) == digit) {
                removeAt = i;                  // remember the latest copy of digit (the fallback is the last copy)
                if (i + 1 < number.length() && number.charAt(i + 1) > digit) {
                    break;                     // a bigger digit moves one position to the left: the best possible removal
                }
            }
        }
        System.out.println(number.substring(0, removeAt) + number.substring(removeAt + 1));   // everything except removeAt
    }
}
