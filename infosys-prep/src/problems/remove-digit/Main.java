import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        String num = st.nextToken();
        char d = st.nextToken().charAt(0);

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
