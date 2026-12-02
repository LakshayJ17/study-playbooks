import java.io.*;
import java.util.*;

public class Main {

    // Each hour she reads from one chapter only, so every chapter takes (its pages / speed) hours, rounded UP.
    static long hoursNeeded(long[] pages, long speed) {
        long total = 0;                        // can reach 10^5 x 10^9, so it must be long
        for (long chapter : pages) {           // chapter = the pages in one chapter
            total += (chapter + speed - 1) / speed;   // division rounded up, using whole numbers only
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;         // how many chapters
        in.nextToken(); long hours = (long) in.nval;   // the hours she has
        long[] pages = new long[n];                    // the pages in each chapter
        for (int i = 0; i < n; i++) {
            in.nextToken(); pages[i] = (long) in.nval;
        }

        long biggest = 0;                      // the biggest chapter
        for (long chapter : pages) biggest = Math.max(biggest, chapter);

        long low = 1, high = biggest;          // speed = biggest always works: 1 hour per chapter
        long answer = high;
        while (low <= high) {
            long mid = (low + high) / 2;       // the speed we try now
            if (hoursNeeded(pages, mid) <= hours) {
                answer = mid;                  // mid is fast enough; remember it and try a slower speed
                high = mid - 1;
            } else {
                low = mid + 1;                 // too slow; every slower speed fails too
            }
        }
        System.out.println(answer);
    }
}
