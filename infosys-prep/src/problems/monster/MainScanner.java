import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                          // how many monsters
        long experience = sc.nextLong();               // our starting experience; long, because it keeps growing

        // monsters[i][0] = power, monsters[i][1] = bonus (kept together)
        long[][] monsters = new long[n][2];
        for (int i = 0; i < n; i++) monsters[i][0] = sc.nextLong();
        for (int i = 0; i < n; i++) monsters[i][1] = sc.nextLong();

        // sort the pairs by power, weakest first; each bonus moves with its own monster
        Arrays.sort(monsters, Comparator.comparingLong(monster -> monster[0]));

        int beaten = 0;
        for (long[] monster : monsters) {
            long power = monster[0], bonus = monster[1];
            if (experience < power) break;   // too weak for this one, so too weak for every stronger one after it
            experience += bonus;             // win: collect the bonus
            beaten++;
        }
        System.out.println(beaten);
    }
}
