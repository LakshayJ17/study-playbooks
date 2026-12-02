import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());

        int n = Integer.parseInt(st.nextToken());   // how many numbers
        String[] numbers = new String[n];
        for (int i = 0; i < n; i++) numbers[i] = st.nextToken();   // keep them as strings, like "30"

        // first goes before second if first+second is bigger than second+first
        Arrays.sort(numbers, (first, second) -> (second + first).compareTo(first + second));

        StringBuilder result = new StringBuilder();
        for (String number : numbers) result.append(number);

        if (result.charAt(0) == '0') System.out.println("0");   // every number was 0
        else System.out.println(result);
    }
}
