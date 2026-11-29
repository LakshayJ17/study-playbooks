import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String num = sc.next();                // the number, read as a word (it can be 100 digits long)
        char d = sc.next().charAt(0);          // the digit to remove

        int removeAt = -1;
        for (int i = 0; i < num.length(); i++) {
            if (num.charAt(i) == d) {
                removeAt = i;                                        // remember the latest d seen
                if (i + 1 < num.length() && num.charAt(i + 1) > d) break;   // a bigger digit moves up
            }
        }
        System.out.println(num.substring(0, removeAt) + num.substring(removeAt + 1));
    }
}
