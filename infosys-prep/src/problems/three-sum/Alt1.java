import java.util.*;

public class Main {
    // Another way: count each value, then try pairs of different values x <= y; the third value z = -x - y is forced.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        HashMap<Integer, Integer> count = new HashMap<>();   // value -> how many times it appears
        for (int i = 0; i < n; i++) {
            int v = sc.nextInt();
            count.put(v, count.getOrDefault(v, 0) + 1);
        }
        int[] vals = new int[count.size()];                  // each different value once, smallest first
        int k = 0;
        for (int v : count.keySet()) vals[k++] = v;
        Arrays.sort(vals);

        List<int[]> found = new ArrayList<>();
        for (int p = 0; p < vals.length; p++) {
            int x = vals[p];
            for (int q = p; q < vals.length; q++) {
                int y = vals[q];
                int z = -x - y;                  // the third number is forced: x + y + z = 0
                if (z < y) break;                // we only build x <= y <= z, and z only shrinks as y grows
                if (!count.containsKey(z)) continue;
                boolean ok;                      // a value used twice needs two copies, three times needs three
                if (x == y && y == z) ok = count.get(x) >= 3;
                else if (x == y) ok = count.get(x) >= 2;
                else if (y == z) ok = count.get(y) >= 2;
                else ok = true;                  // three different values, one copy each is enough
                if (ok) found.add(new int[]{x, y, z});
            }
        }

        StringBuilder out = new StringBuilder();
        out.append(found.size()).append('\n');
        for (int[] t : found) out.append(t[0]).append(' ').append(t[1]).append(' ').append(t[2]).append('\n');
        System.out.print(out);
    }
}
