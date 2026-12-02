// Brute force: try every three places i < j < k and keep each zero-sum triplet once
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        Arrays.sort(a);                                   // so every triplet comes out as x <= y <= z

        Set<String> seen = new HashSet<>();               // triplets already kept, as text "x y z"
        List<int[]> found = new ArrayList<>();
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                for (int k = j + 1; k < n; k++)
                    if (a[i] + a[j] + a[k] == 0 && seen.add(a[i] + " " + a[j] + " " + a[k]))
                        found.add(new int[]{a[i], a[j], a[k]});

        // smallest triplet first: compare x, then y (z is then fixed, since z = -x - y)
        found.sort((p, q) -> p[0] != q[0] ? Integer.compare(p[0], q[0]) : Integer.compare(p[1], q[1]));
        StringBuilder out = new StringBuilder();
        out.append(found.size()).append('\n');
        for (int[] t : found) out.append(t[0]).append(' ').append(t[1]).append(' ').append(t[2]).append('\n');
        System.out.print(out);
    }
}
